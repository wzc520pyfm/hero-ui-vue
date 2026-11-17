<script setup lang="ts">
import { computed } from "vue";
import { useRoute, withBase } from "vitepress";
import HeroLogo from "./HeroLogo.vue";

const props = defineProps<{ lang: string; variant: "mobile" | "actions" }>();
defineEmits<{ "toggle-sidebar": []; "toggle-search": [] }>();
const route = useRoute();

const isZh = computed(() => route.path.includes("/zh/") || props.lang.startsWith("zh"));
const homeHref = computed(() => withBase(isZh.value ? "/zh/vue/" : "/vue/"));
const altLocale = computed(() => {
  // route.path includes the site base (`/docs/vue/...` or `/docs/zh/vue/...`).
  const bare = route.path.replace(/^\/docs(?=\/)/, "") || "/";
  if (bare.startsWith("/zh/")) return { label: "EN", href: withBase(bare.replace(/^\/zh\//, "/")) };
  return { label: "中文", href: withBase(`/zh${bare}`) };
});
const localeLabel = computed(() => (isZh.value ? "ZH" : "EN"));

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.classList.contains("dark");
  root.classList.toggle("dark", !dark);
  root.setAttribute("data-theme", !dark ? "dark" : "light");
  try {
    localStorage.setItem("vitepress-theme-appearance", !dark ? "dark" : "light");
  } catch {}
}
</script>

<template>
  <header v-if="variant === 'mobile'" class="doc-mobile-bar">
    <a class="brand" :href="homeHref" aria-label="HeroUI home">
      <HeroLogo :height="20" />
    </a>
    <div class="doc-mobile-bar__actions">
      <button class="docs-pill" type="button" aria-label="Search" @click="$emit('toggle-search')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      </button>
      <a class="docs-pill docs-pill--label" :href="altLocale.href" :aria-label="altLocale.label">{{ localeLabel }}</a>
      <button class="docs-pill" type="button" aria-label="Toggle theme" @click="toggleTheme">
        <svg class="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>
        <svg class="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
      </button>
      <button class="docs-pill" type="button" aria-label="Menu" @click="$emit('toggle-sidebar')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </header>

  <div v-else class="doc-actions" id="docs-actions">
    <button class="docs-pill" type="button" aria-label="Search" @click="$emit('toggle-search')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    </button>
    <a class="docs-pill docs-pill--label" href="https://github.com/wzc520pyfm/hero-ui-vue" target="_blank" rel="noreferrer" aria-label="GitHub">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.75 5.6.75 12.02c0 5.1 3.29 9.43 7.86 10.96.58.11.79-.26.79-.57v-2.1c-3.2.71-3.87-1.4-3.87-1.4-.52-1.36-1.28-1.72-1.28-1.72-1.05-.73.08-.72.08-.72 1.16.08 1.77 1.22 1.77 1.22 1.03 1.8 2.7 1.28 3.36.98.1-.77.4-1.28.73-1.58-2.55-.3-5.23-1.31-5.23-5.83 0-1.29.45-2.34 1.18-3.17-.12-.3-.51-1.5.11-3.12 0 0 .97-.32 3.18 1.21a10.8 10.8 0 015.8 0c2.2-1.53 3.17-1.21 3.17-1.21.63 1.62.24 2.82.12 3.12.74.83 1.18 1.88 1.18 3.17 0 4.53-2.69 5.52-5.25 5.82.41.37.78 1.08.78 2.18v3.23c0 .31.21.69.8.57a11.53 11.53 0 007.85-10.96C23.25 5.6 18.27.5 12 .5z"/></svg>
    </a>
    <a class="docs-pill docs-pill--label" :href="altLocale.href" :aria-label="altLocale.label">{{ localeLabel }}</a>
    <button class="docs-pill" type="button" aria-label="Toggle theme" @click="toggleTheme">
      <svg class="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>
      <svg class="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
    </button>
  </div>
</template>
