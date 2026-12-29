<script setup lang="ts">
import { withBase } from "vitepress";
import { docNavLabel, useDocNav } from "../useDocNav";

const { prev, next, labels } = useDocNav();
</script>

<template>
  <div v-if="prev || next" class="doc-page-nav">
    <a
      v-if="prev"
      class="docs-pill"
      :href="withBase(prev.link)"
      rel="prev"
      :aria-label="docNavLabel(labels.prev, prev)"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>
    </a>
    <span v-else class="docs-pill is-disabled" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>
    </span>
    <a
      v-if="next"
      class="docs-pill"
      :href="withBase(next.link)"
      rel="next"
      :aria-label="docNavLabel(labels.next, next)"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
    </a>
    <span v-else class="docs-pill is-disabled" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
    </span>
  </div>
</template>
