<script setup lang="ts">
import { Spinner } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4 rounded-xl border border-border bg-surface px-5 py-4">
    <Spinner class="text-accent" color="current" size="sm" />
    <Spinner class="text-muted" color="current" size="md" />
    <Spinner class="text-success" color="current" size="lg" />
  </div>
</template>
