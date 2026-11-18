<script setup lang="ts">
import { computed } from "vue";
import { chromeCopy } from "../chrome/chrome-copy";

const props = defineProps<{ isZh: boolean }>();
const copy = computed(() => chromeCopy(props.isZh));
const href = "https://heroui.pro?utm_source=hero-ui-vue&utm_medium=docs_toc&utm_campaign=pro_default";
</script>

<template>
  <a class="docs-pro-card" data-toc-promo="" :href="href" target="_blank" rel="noreferrer">
    <span class="docs-pro-card__title">{{ copy.proTitle }}</span>
    <span class="docs-pro-card__body">{{ copy.proBody }}</span>
    <span class="docs-soft-pill">
      {{ copy.proCta }}
      <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 8a.75.75 0 0 1 .75-.75h7.19L8.22 4.53a.75.75 0 1 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 1 1-1.06-1.06l2.72-2.72H3.75A.75.75 0 0 1 3 8z"/></svg>
    </span>
  </a>
</template>
