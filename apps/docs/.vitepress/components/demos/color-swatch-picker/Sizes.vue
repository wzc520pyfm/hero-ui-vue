<script setup lang="ts">
import { ColorSwatchPicker } from "@hero-ui-vue/vue";

const colors = ["#F43F5E", "#D946EF", "#8B5CF6", "#3B82F6", "#06B6D4", "#10B981", "#84CC16"];
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
</script>
<template>
  <div class="flex flex-col gap-6">
    <div v-for="size in sizes" :key="size" class="flex items-center gap-4">
      <span class="w-8 text-sm text-muted">{{ size }}</span>
      <ColorSwatchPicker :size="size">
        <ColorSwatchPicker.Item v-for="color in colors" :key="color" :color="color">
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      </ColorSwatchPicker>
    </div>
  </div>
</template>
