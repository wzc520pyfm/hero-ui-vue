<script setup lang="ts">
import { computed } from "vue";
import { useData, useRoute, withBase } from "vitepress";

const props = defineProps<{ nav: any[]; lang: string }>();
defineEmits<{ "toggle-sidebar": []; "toggle-search": [] }>();
const { site, theme } = useData();
const route = useRoute();

const isZh = computed(() => route.path.includes("/zh/") || props.lang.startsWith("zh"));
const altLocale = computed(() => {
  // switch between /vue/ and /zh/vue/ based paths
  const p = route.path;
  if (p.startsWith("/zh/")) return { label: "EN", href: withBase(p.replace(/^\/zh\//, "/")) };
  return { label: "中文", href: withBase("/zh" + p) };
});
function toggleTheme() {
  const root = document.documentElement;
  const dark = root.classList.contains("dark");
  root.classList.toggle("dark", !dark);
  root.setAttribute("data-theme", !dark ? "dark" : "light");
  try { localStorage.setItem("vitepress-theme-appearance", !dark ? "dark" : "light"); } catch {}
}
</script>

<template>
  <header class="doc-header">
    <div class="doc-header__inner">
      <button class="icon-btn mobile-only" aria-label="Menu" @click="$emit('toggle-sidebar')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <a class="brand" :href="withBase(isZh ? '/zh/vue/' : '/vue/')">
        <span class="brand-mark">H</span>
        <span class="brand-text">HeroUI Vue</span>
      </a>
      <nav class="top-nav">
        <a v-for="item in nav" :key="item.text" :href="item.link.startsWith('http') ? item.link : withBase(item.link)" class="top-nav__link" :target="item.link.startsWith('http') ? '_blank' : undefined">{{ item.text }}</a>
      </nav>
      <div class="header-actions">
        <button class="search-btn" @click="$emit('toggle-search')" aria-label="Search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <span>Search</span>
          <kbd>⌘K</kbd>
        </button>
        <a class="icon-btn" :href="altLocale.href" :aria-label="altLocale.label">{{ altLocale.label }}</a>
        <button class="icon-btn" aria-label="Toggle theme" @click="toggleTheme">
          <svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>
          <svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
        </button>
        <a class="icon-btn" href="https://github.com/wzc520pyfm/hero-ui-vue" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.75 5.6.75 12.02c0 5.1 3.29 9.43 7.86 10.96.58.11.79-.26.79-.57v-2.1c-3.2.71-3.87-1.4-3.87-1.4-.52-1.36-1.28-1.72-1.28-1.72-1.05-.73.08-.72.08-.72 1.16.08 1.77 1.22 1.77 1.22 1.03 1.8 2.7 1.28 3.36.98.1-.77.4-1.28.73-1.58-2.55-.3-5.23-1.31-5.23-5.83 0-1.29.45-2.34 1.18-3.17-.12-.3-.51-1.5.11-3.12 0 0 .97-.32 3.18 1.21a10.8 10.8 0 015.8 0c2.2-1.53 3.17-1.21 3.17-1.21.63 1.62.24 2.82.12 3.12.74.83 1.18 1.88 1.18 3.17 0 4.53-2.69 5.52-5.25 5.82.41.37.78 1.08.78 2.18v3.23c0 .31.21.69.8.57a11.53 11.53 0 007.85-10.96C23.25 5.6 18.27.5 12 .5z"/></svg>
        </a>
      </div>
    </div>
  </header>
</template>
