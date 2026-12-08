<script setup lang="ts">
import { Spinner } from "@hero-ui-vue/vue";

const SIZE_LABELS = {
  lg: "大",
  md: "中",
  sm: "小",
  xl: "特大",
} as const;

const sizes = ["sm", "md", "lg", "xl"] as const;
</script>

<template>
  <div class="flex items-center gap-8">
    <div v-for="size in sizes" :key="size" class="flex flex-col items-center gap-2">
      <Spinner :size="size" />
      <span class="text-xs text-muted">{{ SIZE_LABELS[size] }}</span>
    </div>
  </div>
</template>
