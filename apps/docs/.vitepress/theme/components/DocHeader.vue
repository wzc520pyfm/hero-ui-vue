<script setup lang="ts">
import { computed } from "vue";
import { useRoute, withBase } from "vitepress";
import HeroLogo from "./HeroLogo.vue";
import AppearancePill from "./AppearancePill.vue";
import AskAiButton from "./AskAiButton.vue";
import GitHubLink from "./GitHubLink.vue";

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
      <AskAiButton />
      <a class="docs-pill docs-pill--label" :href="altLocale.href" :aria-label="altLocale.label">{{ localeLabel }}</a>
      <AppearancePill :is-zh="isZh" />
      <button class="docs-pill" type="button" aria-label="Menu" @click="$emit('toggle-sidebar')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </header>

  <div v-else class="doc-actions" id="docs-actions">
    <button class="docs-pill" type="button" aria-label="Search" @click="$emit('toggle-search')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    </button>
    <AskAiButton />
    <GitHubLink />
    <a class="docs-pill docs-pill--label" :href="altLocale.href" :aria-label="altLocale.label">{{ localeLabel }}</a>
    <AppearancePill :is-zh="isZh" />
  </div>
</template>
