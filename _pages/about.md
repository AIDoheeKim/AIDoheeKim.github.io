---
layout: page
title: HOME
permalink: /
nav: true
nav_order: 1
---

{% assign partners = site.data.partners %}
{% assign partner_count = partners.size %}
{% assign min_items = 20 %}
{% assign repeat_count = min_items | plus: partner_count | minus: 1 | divided_by: partner_count %}
{% if repeat_count < 2 %}{% assign repeat_count = 2 %}{% endif %}
{% assign loop_percent = 100.0 | divided_by: repeat_count | round: 4 %}

<style>
.page-title,
h1.post-title,
.post-title,
header.post-header h1,
.page-header h1 {
  display: none !important;
}

body {
  background-color: var(--global-bg-color) !important;
}

.post,
.page-content,
main {
  background-color: var(--global-bg-color) !important;
}

.navbar .nav-link {
  font-weight: 500;
}

:root {
  --dolab-muted-text-color: #555555;
  --dolab-subtle-text-color: #666666;
  --dolab-surface-color: #fafafa;
  --dolab-soft-surface-color: #f7f9fc;
  --dolab-soft-border-color: #e8e8e8;
  --dolab-hiring-border-color: #e0e8f0;
  --dolab-heading-shadow-color: #111111;
  --dolab-highlight-blue: #d4eeff;
  --dolab-highlight-green: #bff7df;
  --dolab-highlight-orange: #ffe2a8;
  --dolab-highlight-pink: #ffd6e7;
  --dolab-social-cv-bg: #111111;
  --dolab-social-cv-text: #ffffff;
  --dolab-logo-filter: none;
  --dolab-partner-logo-filter: none;
}

html[data-theme="dark"] {
  --dolab-muted-text-color: #d0d0d0;
  --dolab-subtle-text-color: #b8b8b8;
  --dolab-surface-color: var(--global-card-bg-color);
  --dolab-soft-surface-color: #20242a;
  --dolab-soft-border-color: var(--global-divider-color);
  --dolab-hiring-border-color: var(--global-divider-color);
  --dolab-heading-shadow-color: var(--global-text-color);
  --dolab-highlight-blue: #123247;
  --dolab-highlight-green: #173d2c;
  --dolab-highlight-orange: #4a3215;
  --dolab-highlight-pink: #4a2134;
  --dolab-social-cv-bg: #f0f0f0;
  --dolab-social-cv-text: #111111;
  --dolab-logo-filter: invert(1) hue-rotate(180deg) saturate(1.15);
  --dolab-partner-logo-filter: brightness(0) invert(1);
}

/* Hero */
.dolab-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
  padding: 90px 0 70px;
  border-bottom: 1px solid var(--global-divider-color);
  margin-bottom: 36px;
}

.hero-left {
  flex: 1;
}

.hero-left h1 {
  font-size: 42px;
  font-weight: 800;
  color: var(--global-text-color);
  line-height: 1.2;
  margin: 0 0 12px 0;
  background: none !important;
  padding: 0 !important;
}
.hero-left .hero-pronunciation {
  font-size: 15px;
  font-weight: 600;
  color: var(--global-text-color-light);
  margin: -4px 0 16px 0;
  letter-spacing: 0.02em;
}

.hero-left .hero-univ {
  font-size: 22px;
  font-weight: 600;
  color: var(--global-text-color-light);
  margin: 0 0 24px 0;
  line-height: 1.25;
}

.hero-left .hero-univ span {
  display: block;
  color: var(--global-text-color-light) !important;
}

.hero-left .hero-univ .univ-indent {
  padding-left: 28px;
}

.hero-left .hero-tagline {
  font-size: 16px;
  color: var(--dolab-muted-text-color);
  line-height: 1.7;
  margin: 0;
}

.hero-left .hero-tagline span {
  display: block;
}

.hero-right {
  flex: 1.5;
  min-width: 0;
  display: flex;
  justify-content: flex-end;
}

.hero-right picture {
  display: block;
  width: 100%;
  max-width: 900px;
}

.hero-right img {
  display: block;
  max-width: 900px;
  width: 100%;
  height: auto;
  border-radius: 16px;
  filter: var(--dolab-logo-filter);
}

/* Section */
.dolab-section {
  margin: 70px 0;
}

.dolab-section h2 {
  font-size: 30px;
  font-family: 'Paperozi_SemiBold', sans-serif !important;
  font-weight: 900 !important;
  letter-spacing: 0;
  color: var(--global-text-color);
  text-shadow: 0.5px 0 var(--dolab-heading-shadow-color), -0.2px 0 var(--dolab-heading-shadow-color);
  margin-bottom: 24px;
  padding: 3px 9px 5px;
  border-bottom: none;
  display: inline-block;
  line-height: 1.15;
  border-radius: 2px;
}

.highlight-blue {
  background: var(--dolab-highlight-blue);
}

.highlight-green {
  background: var(--dolab-highlight-green);
}

.highlight-orange {
  background: var(--dolab-highlight-orange);
}

.highlight-pink {
  background: var(--dolab-highlight-pink);
}

.dolab-section p {
  font-size: 17px;
  line-height: 1.8;
  color: var(--dolab-muted-text-color);
}

/* Partners marquee */
.partners-section {
  margin: 0 0 40px 0;
  padding-top: 0;
}

.partners-marquee {
  overflow: hidden;
  position: relative;
  width: 100%;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
}

.partners-track {
  display: flex;
  align-items: center;
  width: max-content;
  animation: partners-scroll 17s linear infinite;
  animation-play-state: running !important;
}

.partners-marquee:hover .partners-track {
  animation-play-state: paused;
}

/* The track repeats the partner list `repeat_count` times (computed above
   from the number of entries in _data/partners.yml, minimum 2) so the row
   always overflows the viewport width. Looping at -{loop_percent}% (i.e.
   1/repeat_count of the track) lands exactly back on an identical copy, so
   the scroll never runs out of content or visibly jumps.

   Important: spacing between logos is done with margin-right on
   .partner-logo (not `gap` on this flex container). With `gap`, the last
   item has no trailing space, so the track's total width would be
   `repeat_count * period - gap` instead of an exact multiple of
   repeat_count — making the -{loop_percent}% jump land short by
   (gap / repeat_count)px every single loop, which shows up as a stutter.
   margin-right on every item (including the last) keeps the width an exact
   multiple of repeat_count so the loop is pixel-perfect. */
@keyframes partners-scroll {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-{{ loop_percent }}%, 0, 0);
  }
}

.partner-logo {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  margin-right: 72px;
}

.partner-logo img {
  height: 100%;
  width: auto;
  object-fit: contain;
  display: block;
  filter: var(--dolab-partner-logo-filter);
}

/* The LG mark's original white details become transparent in dark mode,
   preserving the symbol instead of flattening it into a solid white disc. */
html[data-theme="dark"] .partner-logo.lg-electronics img {
  content: url('/assets/img/partners/lg_logo_dark.svg');
}

/* Simple Lab News */
.lab-news-section {
  width: 100%;
  max-width: 980px;
  margin: 0 0 70px 0;
}

.lab-news-section .simple-news-list {
  margin-bottom: 0;
}

.lab-news-more {
  margin-left: 22px;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.8;
}

/* Research Grid */
.research-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 24px;
}

.research-card {
  background: var(--dolab-surface-color);
  border: 1px solid var(--dolab-soft-border-color);
  border-radius: 12px;
  padding: 28px 30px;
}

.research-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--global-text-color);
  margin: 0 0 10px 0;
}

.research-card p {
  font-size: 15px;
  color: var(--dolab-subtle-text-color);
  margin: 0;
  line-height: 1.6;
}

/* Hiring */
.hiring-box {
  background: var(--dolab-soft-surface-color);
  border: 1px solid var(--dolab-hiring-border-color);
  border-radius: 12px;
  padding: 36px 40px;
  font-size: 16px;
  line-height: 2.2;
  color: var(--dolab-muted-text-color);
}

.hiring-box p {
  font-size: 16px;
  color: var(--dolab-muted-text-color);
  line-height: 1.8;
  margin: 0;
}

/* Contact */
.contact-box {
  background: var(--dolab-surface-color);
  border: 1px solid var(--dolab-soft-border-color);
  border-radius: 12px;
  padding: 36px 40px;
  font-size: 16px;
  line-height: 2.2;
  color: var(--dolab-muted-text-color);
}

.contact-box strong {
  color: var(--global-theme-color);
}

.dolab-social {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 32px;
  flex-wrap: wrap;
  text-align: center;
}

.dolab-social-link {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.dolab-social-link:hover {
  text-decoration: none;
}

.dolab-social-link img {
  width: 28px;
  height: 28px;
  filter: invert(1);
}

.dolab-social-cv {
  background: var(--dolab-social-cv-bg);
}

.dolab-social-cv span {
  color: var(--dolab-social-cv-text);
  font-weight: 700;
  font-size: 14px;
}

.dolab-social-gmail {
  background: #ea4335;
}

.dolab-social-linkedin {
  background: #0077b5;
}

.dolab-social-scholar {
  background: #4285f4;
}

.dolab-social-orcid {
  background: #a6ce39;
}

.dolab-social-researchgate {
  background: #00ccbb;
}

@media (max-width: 768px) {
  .dolab-hero {
    flex-direction: column;
    padding: 60px 0;
  }

  .hero-right {
    width: 100%;
    justify-content: center;
  }

  .research-grid {
    grid-template-columns: 1fr;
  }

  .hiring-box {
    padding: 28px 24px;
  }
}
</style>

<!-- Hero -->
<div class="dolab-hero">
  <div class="hero-left">
    <h1>Data Optimization Lab</h1>
    <p class="hero-pronunciation"></p>
    <p class="hero-univ">
      <span>@ Changwon National</span>
      <span class="univ-indent">University</span>
    </p>
    <p class="hero-tagline">
      <span>Optimizing the Real World through</span>
      <span>Data-Driven Intelligence</span>
    </p>
  </div>
  <div class="hero-right">
    {% include responsive_image.liquid path="/assets/img/dolab-logo-wide.png" alt="DOLab — Data Optimization Lab" width="1050" height="600" sizes="(max-width: 768px) 100vw, 540px" loading="eager" cache_bust=true %}
  </div>
</div>

<!-- Partners marquee -->
<div class="dolab-section partners-section">
  <div class="partners-marquee">
    <div class="partners-track">
      {% for i in (1..repeat_count) %}{% for partner in partners %}{% assign logo_height = partner.height | default: 40 %}{% if i == 1 %}<div class="partner-logo{% if partner.class %} {{ partner.class }}{% endif %}" style="height: {{ logo_height }}px;">
        <img src="{{ partner.image }}" alt="{{ partner.name }}">
      </div>
      {% else %}<div class="partner-logo{% if partner.class %} {{ partner.class }}{% endif %}" style="height: {{ logo_height }}px;" aria-hidden="true">
        <img src="{{ partner.image }}" alt="">
      </div>
      {% endif %}{% endfor %}{% endfor %}
    </div>
  </div>
</div>

<div class="dolab-section lab-news-section">
  <h2 class="highlight-blue"><a href="{{ "/news/" | relative_url }}" style="color: inherit;">Lab News</a></h2>

  {% include simple-news-list.liquid limit=4 %}
</div>

<div class="dolab-section">
  <h2 class="highlight-orange">Research Areas</h2>
  <div class="research-grid">
    <div class="research-card">
      <h3>Time Series Analysis</h3>
      <p>Modeling and forecasting sequential data for real-world applications</p>
    </div>
    <div class="research-card">
      <h3>Machine / Deep Learning</h3>
      <p>Developing intelligent models using data-driven learning methods</p>
    </div>
    <div class="research-card">
      <h3>Optimization</h3>
      <p>Solving complex decision-making problems with mathematical optimization</p>
    </div>
    <div class="research-card">
      <h3>Explainable AI</h3>
      <p>Making AI models interpretable, reliable, and transparent</p>
    </div>
    <div class="research-card">
      <h3>Multi-modal AI</h3>
      <p>Combining multiple types of data for advanced AI systems</p>
    </div>
  </div>
</div>

<div class="dolab-section">
  <h2 class="highlight-pink">Now Hiring</h2>

  <div class="hiring-box">
    <p>
      We are actively recruiting <strong>MS/PhD students and undergraduate research interns</strong>
      who are passionate about AI, optimization, and data science.<br><br>
      Please send your CV and a brief statement of interest to
      <strong>kimdohee@changwon.ac.kr</strong>
    </p>
  </div>
</div>

<div class="dolab-section">
  <h2 class="highlight-blue">Contact</h2>
  <div class="contact-box">
    <strong>Dohee Kim</strong><br>
    Department of Artificial Intelligence Engineering<br>
    Glocal Advanced Institute of Science & Technology-Artificial Intelligence<br>
    Changwon National University<br>
    Changwon, South Korea<br>
    kimdohee@changwon.ac.kr
  </div>

  <div class="dolab-social">
    <a class="dolab-social-link dolab-social-cv" href="/assets/pdf/CV_DoheeKim.pdf" target="_blank">
      <span>CV</span>
    </a>
    <a class="dolab-social-link dolab-social-gmail" href="mailto:kimdohee@changwon.ac.kr">
      <img src="{{ '/assets/img/icons/gmail.svg' | relative_url }}" alt="Gmail" width="28" height="28" loading="lazy" decoding="async">
    </a>
    <a class="dolab-social-link dolab-social-linkedin" href="https://www.linkedin.com/in/dohee-kim-99a694305" target="_blank">
      <img src="{{ '/assets/img/icons/linkedin.svg' | relative_url }}" alt="LinkedIn" width="28" height="28" loading="lazy" decoding="async">
    </a>
    <a class="dolab-social-link dolab-social-scholar" href="https://scholar.google.com/citations?user=L6k7jvIAAAAJ" target="_blank">
      <img src="{{ '/assets/img/icons/googlescholar.svg' | relative_url }}" alt="Google Scholar" width="28" height="28" loading="lazy" decoding="async">
    </a>
    <a class="dolab-social-link dolab-social-orcid" href="https://orcid.org/0000-0002-8153-1422" target="_blank">
      <img src="{{ '/assets/img/icons/orcid.svg' | relative_url }}" alt="ORCID" width="28" height="28" loading="lazy" decoding="async">
    </a>
    <a class="dolab-social-link dolab-social-researchgate" href="https://www.researchgate.net/profile/Dohee-Kim-6" target="_blank">
      <img src="{{ '/assets/img/icons/researchgate.svg' | relative_url }}" alt="ResearchGate" width="28" height="28" loading="lazy" decoding="async">
    </a>
  </div>
</div>

{% include visitor_dashboard.liquid %}
