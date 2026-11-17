<script setup lang="ts">
import { withBase } from "vitepress";
import { useDocNav } from "../useDocNav";

const { prev, next, isZh, labels } = useDocNav();
</script>

<template>
  <nav v-if="prev || next" class="doc-footer" :aria-label="isZh ? '页面导航' : 'Page navigation'">
    <a
      v-if="prev"
      class="doc-footer__link"
      :href="withBase(prev.link)"
      rel="prev"
      :aria-label="`${labels.prev}: ${prev.text}`"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>
      <span>{{ prev.text }}</span>
    </a>
    <a
      v-if="next"
      class="doc-footer__link is-next"
      :href="withBase(next.link)"
      rel="next"
      :aria-label="`${labels.next}: ${next.text}`"
    >
      <span>{{ next.text }}</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
    </a>
  </nav>
</template>
