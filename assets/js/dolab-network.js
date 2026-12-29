/*! Edge search adapted from particles.js 2.2.3
Copyright © 2017 Marc Bruederlin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(() => {
  "use strict";

  const canvas = document.getElementById("dolab-network");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;

  const hero = canvas.closest(".dolab-hero");
  const logo = hero.querySelector(".hero-right img");
  const copy = hero.querySelector(".hero-left");
  const button = hero.querySelector(".network-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const pointer = { x: 0, y: 0, active: false };
  const tau = Math.PI * 2;
  // Graph vertices in the original 1050 x 600 DOLab wordmark.
  const vertices = [
    [122, 295],
    [185, 260],
    [258, 294],
    [365, 215],
    [448, 275],
    [574, 78],
    [634, 163],
    [674, 120],
    [756, 96],
  ];
  const clamp = (n) => Math.min(1, Math.max(0, n));
  let width, height, radius, nodes, path, textBox, wordmark, colors;
  let elapsed = 0,
    last = 0,
    frame = 0,
    visible = true,
    paused = reduced.matches;

  function layout() {
    const field = canvas.parentElement;
    field.style.width = root.clientWidth + "px";
    const box = canvas.getBoundingClientRect();
    width = box.width;
    height = box.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const image = logo.getBoundingClientRect();
    const text = copy.getBoundingClientRect();
    const left = image.left - box.left,
      top = image.top - box.top;
    const scale = image.width / 1050;
    path = vertices.map(([x, y]) => ({ x: left + x * scale, y: top + y * scale, anchor: true, alpha: 1 }));
    wordmark = [left + 86 * scale, top + 304 * scale, left + 968 * scale, top + 554 * scale];
    textBox = [text.left - box.left, text.top - box.top, text.right - box.left, text.bottom - box.top];

    // Keep the same constellation on repeat visits and when fonts finish loading.
    let seed = 257;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const mobile = width <= 768;
    radius = mobile ? 90 : 132;
    const spacing = mobile ? 51 : 72;
    nodes = [...path];
    for (let x = -spacing; x < width + spacing; x += spacing) {
      for (let y = -spacing; y < height + spacing; y += spacing) {
        nodes.push({
          ox: x + random() * spacing,
          oy: y + random() * spacing,
          phase: random() * tau,
          speed: 0.18 + random() * 0.22,
          size: 0.85 + random() ** 2 * 2.1,
          warm: random() < 0.085,
        });
      }
    }
    pointer.active = false;
    paint();
  }

  function theme() {
    colors =
      root.dataset.theme === "dark"
        ? { line: "#68bff9", dot: "#7bcfff", warm: "#ff9377", pulse: "#c3f2ff" }
        : { line: "#388fca", dot: "#1785c2", warm: "#ff643e", pulse: "#0076bd" };
    if (nodes) paint();
  }

  function clearance(x, y, [x1, y1, x2, y2]) {
    return clamp(Math.hypot(Math.max(0, x1 - x, x - x2), Math.max(0, y1 - y, y - y2)) / 65);
  }

  function dot(x, y, r, color, alpha, outline = false) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    if (outline) {
      ctx.strokeStyle = color;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  function edge(a, b, color, alpha) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function paint() {
    ctx.clearRect(0, 0, width, height);
    for (const p of nodes) {
      if (p.anchor) continue;
      const t = elapsed * p.speed + p.phase;
      p.x = p.ox + 21 * Math.sin(t);
      p.y = p.oy + 18 * Math.cos(t * 1.3);
      p.near = pointer.active ? clamp(1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / 165) : 0;
      p.x += (pointer.x - p.x) * p.near * 0.22;
      p.y += (pointer.y - p.y) * p.near * 0.22;
      p.alpha = (0.045 + 0.955 * clearance(p.x, p.y, textBox)) * clearance(p.x, p.y, wordmark);
    }
    // Sort horizontally so the distance search stops at the edge of each neighborhood.
    nodes.sort((a, b) => a.x - b.x);
    ctx.lineWidth = 0.9;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        if (dx > radius) break;
        if (a.anchor && b.anchor) continue;
        const d = Math.hypot(dx, b.y - a.y);
        if (d >= radius) continue;
        const strength = (1 - d / radius) * Math.min(a.alpha, b.alpha);
        edge(a, b, colors.line, strength * (a.anchor || b.anchor ? 0.8 : 0.54));
      }
      if (a.anchor) continue;
      if (a.near) edge(a, pointer, colors.pulse, a.near * a.alpha * 0.72);
      const color = a.warm ? colors.warm : colors.dot;
      dot(a.x, a.y, a.size + a.near, color, a.alpha * (0.72 + 0.28 * a.near));
      if (a.size > 2.6) dot(a.x, a.y, a.size + 3, color, a.alpha * 0.28, true);
    }

    // A pulse visits the measured points, then follows the dashed forecast.
    const step = (elapsed * 1.25) % (path.length + 1);
    for (let i = 0; i < path.length; i++) {
      const p = path[i];
      const phase = step - i;
      if (phase < 0 || phase >= 1.75) continue;
      const color = i % 2 === 0 ? colors.warm : colors.pulse;
      dot(p.x, p.y, 7 + 13 * phase, color, 0.65 * (1 - phase / 1.75), true);
      dot(p.x, p.y, 7 + 7 * phase, color, 0.18 * (1 - phase / 1.75));
      const q = path[i + 1];
      if (!q || phase >= 1) continue;
      const x = p.x + (q.x - p.x) * phase,
        y = p.y + (q.y - p.y) * phase;
      dot(x, y, 5, colors.pulse, 0.2);
      dot(x, y, 3.3, colors.pulse, 1);
    }
    ctx.globalAlpha = 1;
  }

  function animate(now) {
    if (now - last >= 1000 / 30 - 1) {
      elapsed += Math.min(0.06, (now - last) / 1000);
      last = now;
      paint();
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    pointer.active = false;
    if (visible && !document.hidden && !paused) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    } else {
      paint();
    }
    button.dataset.paused = String(paused);
    button.title = paused ? "Play network animation" : "Pause network animation";
    button.setAttribute("aria-label", button.title);
  }

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || paused) return;
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.active = clearance(pointer.x, pointer.y, textBox) > 0 && clearance(pointer.x, pointer.y, wordmark) > 0;
  });
  hero.addEventListener("pointerleave", () => {
    pointer.active = false;
  });
  button.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("resize", layout);
  const resize = new ResizeObserver(layout);
  for (const element of [hero, logo, copy]) resize.observe(element);
  new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
  theme();
  layout();
  button.hidden = false;
  sync();
})();
