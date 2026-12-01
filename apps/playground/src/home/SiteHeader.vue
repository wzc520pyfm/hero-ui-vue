<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { enterpriseHref, officialLinks, primaryNav, siteRoutes } from "../site-routes";
import CtaLink from "./CtaLink.vue";
import Wordmark from "./Wordmark.vue";

const scrolled = ref(false);
const menuOpen = ref(false);
const openGroup = ref<string | null>(null);
const stars = ref<string | null>(null);

function toggleGroup(id: string, event: MouseEvent) {
  // Hover already opens the menu. A pointer click should leave it open;
  // keyboard activation toggles so it can be dismissed without a pointer.
  if (event.detail === 0) openGroup.value = openGroup.value === id ? null : id;
  else openGroup.value = id;
}

function onPointerDown(event: PointerEvent) {
  const target = event.target as Node | null;
  if (!(target instanceof Node)) return;
  if (!document.querySelector(".m-nav")?.contains(target)) openGroup.value = null;
}

function onKey(event: KeyboardEvent) {
  if (event.key === "Escape") {
    openGroup.value = null;
    menuOpen.value = false;
  }
}

function onScroll() {
  scrolled.value = window.scrollY > 8;
}

function formatStars(count: number) {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}k` : String(count);
}

onMounted(async () => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("keydown", onKey);
  try {
    const response = await fetch(`https://api.github.com/repos/wzc520pyfm/hero-ui-vue`);
    if (!response.ok) return;
    const data = (await response.json()) as { stargazers_count?: number };
    if (typeof data.stargazers_count === "number") stars.value = formatStars(data.stargazers_count);
  } catch {
    stars.value = null;
  }
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  document.removeEventListener("pointerdown", onPointerDown);
  window.removeEventListener("keydown", onKey);
});
</script>

<template>
  <header class="m-header" :data-scrolled="scrolled" :data-open="menuOpen">
    <div class="m-header-fade" aria-hidden="true"></div>
    <div class="m-header-bar">
      <a class="m-brand" :href="siteRoutes.home" aria-label="Hero UI Vue home">
        <Wordmark :height="28" />
        <span class="m-brand-vue">Vue</span>
      </a>
      <nav class="m-nav" aria-label="Main">
        <ul class="m-nav-list">
          <li
            v-for="group in primaryNav"
            :key="group.id"
            class="m-nav-item"
            :data-open="openGroup === group.id"
            @mouseenter="openGroup = group.id"
            @focusin="openGroup = group.id"
          >
            <button class="m-nav-trigger" type="button" aria-haspopup="true" :aria-expanded="openGroup === group.id" @click="toggleGroup(group.id, $event)">
              {{ group.label }}
              <svg class="m-caret" viewBox="0 0 16 16" aria-hidden="true">
                <path fill="currentColor" d="M2.97 5.47a.75.75 0 0 1 1.06 0L8 9.44l3.97-3.97a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 0-1.06" />
              </svg>
            </button>
            <div class="m-menu" role="group" :aria-label="group.label">
              <a
                v-for="item in group.items"
                :key="item.href + item.title"
                :href="item.href"
                :target="item.external ? '_blank' : undefined"
                :rel="item.external ? 'noreferrer noopener' : undefined"
              >
                <strong>{{ item.title }}</strong>
                <span>{{ item.detail }}</span>
              </a>
            </div>
          </li>
          <li>
            <a class="m-nav-link" :href="enterpriseHref" target="_blank" rel="noreferrer noopener">Enterprise</a>
          </li>
        </ul>
      </nav>
      <div class="m-header-actions">
        <a
          class="m-github"
          :href="officialLinks.vueRepo"
          target="_blank"
          rel="noreferrer noopener"
          :aria-label="stars ? `Hero UI Vue on GitHub, ${stars} stars` : 'Hero UI Vue on GitHub'"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M12 2.5a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-.6-1.11-.91-1.11-.91-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85v2.74c0 .27.16.59.67.5A10 10 0 0 0 22 12.5a10 10 0 0 0-10-10Z" />
          </svg>
          <span v-if="stars" class="tabular-nums">{{ stars }}</span>
        </a>
        <CtaLink :href="siteRoutes.quickStart">Get started</CtaLink>
        <button
          class="m-menu-button"
          type="button"
          aria-label="Open menu"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3.5 7h13M3.5 13h13" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" />
          </svg>
        </button>
      </div>
    </div>
    <div v-if="menuOpen" class="m-drawer">
      <details v-for="group in primaryNav" :key="group.id" open>
        <summary>{{ group.label }}</summary>
        <a
          v-for="item in group.items"
          :key="item.href + item.title"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noreferrer noopener' : undefined"
          @click="menuOpen = false"
        >
          {{ item.title }}
        </a>
      </details>
      <a :href="enterpriseHref" target="_blank" rel="noreferrer noopener">Enterprise</a>
    </div>
  </header>
</template>
