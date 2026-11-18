<script setup lang="ts">
import { onMounted, ref } from "vue";
import { VUE_REPO_URL, fetchVueStars, formatStars } from "../chrome/github-stars";

const stars = ref<string | null>(null);

onMounted(async () => {
  try {
    const count = await fetchVueStars();
    stars.value = count == null ? null : formatStars(count);
  } catch {
    stars.value = null;
  }
});
</script>

<template>
  <a class="docs-pill docs-pill--label docs-github" :href="VUE_REPO_URL" target="_blank" rel="noreferrer" aria-label="GitHub">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8a9.6 9.6 0 0 1 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85v2.74c0 .27.16.59.67.5A10 10 0 0 0 22 12.5a10 10 0 0 0-10-10z"/></svg>
    <span v-if="stars" class="docs-github__count">{{ stars }}</span>
  </a>
</template>
