<script setup lang="ts">
import { Surface } from "@hero-ui-vue/vue";
const items = [
  { variant: "default" as const, body: "This is a default surface variant. It uses bg-surface styling." },
  { variant: "secondary" as const, body: "This is a secondary surface variant. It uses bg-surface-secondary styling." },
  { variant: "tertiary" as const, body: "This is a tertiary surface variant. It uses bg-surface-tertiary styling." },
  { variant: "transparent" as const, body: "This is a transparent surface variant. It has no background, suitable for overlays and cards with custom backgrounds." },
];
</script>
<template>
  <div class="flex flex-col gap-4">
    <div v-for="item in items" :key="item.variant" class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">{{ item.variant }}</p>
      <Surface class="flex min-w-[320px] flex-col gap-3 rounded-3xl p-6" :class="item.variant === 'transparent' ? 'border' : ''" :variant="item.variant">
        <h3 class="text-base font-semibold text-foreground">Surface Content</h3>
        <p class="text-sm text-muted">{{ item.body }}</p>
      </Surface>
    </div>
  </div>
</template>
