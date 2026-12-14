---
layout: page
permalink: /publications/
title: PUBLICATIONS
description:
nav: true
nav_order: 2
---

<style>
/* Publications page only */

/* ABBR 배지를 글자 크기만큼만 표시 */
.publications .abbr {
  background: transparent !important;
  background-color: transparent !important;
  box-shadow: none !important;
  border: none !important;
}

.publications .abbr abbr {
  display: inline-block !important;
  background: var(--global-badge-bg-color) !important;
  background-color: var(--global-badge-bg-color) !important;
  background-image: none !important;
  box-shadow: none !important;
  border: none !important;
  color: var(--global-badge-text-color) !important;
  text-shadow: none !important;
  padding: 2px 8px !important;
  border-radius: 2px !important;
  line-height: 1.2 !important;
}

/* 연도(2026, 2025...) 진하게 */
.publications h2.bibliography {
  color: var(--global-theme-color) !important;
  -webkit-text-fill-color: var(--global-theme-color) !important;
  text-shadow: none !important;
  font-weight: 700 !important;
  opacity: 1 !important;
}

/* 검색 하이라이트 검은색 방지 */
.publications mark,
.publications .search-highlight,
.publications .search-match {
  background: var(--global-search-highlight-bg-color) !important;
  color: var(--global-search-highlight-text-color) !important;
  -webkit-text-fill-color: var(--global-search-highlight-text-color) !important;
}
</style>

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>