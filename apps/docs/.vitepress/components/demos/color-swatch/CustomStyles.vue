<script setup lang="ts">
import { ColorSwatch, type ColorSwatchRenderProps } from "@hero-ui-vue/vue";

const colors = ["#0485F7", "#EF4444", "#F59E0B", "#10B981", "#D946EF"];

function glow(color: string) {
  return () => ({ boxShadow: `0 0 20px 2px ${color}` });
}

function gradient({ color }: ColorSwatchRenderProps) {
  return { background: `linear-gradient(135deg, ${color.toString("css")}, white)` };
}
</script>
<template>
  <div class="flex flex-col gap-8">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Glow Effect</span>
      <div class="flex items-center gap-4">
        <ColorSwatch
          v-for="color in colors"
          :key="color"
          :color="color"
          size="xl"
          :render-style="glow(color)"
        />
      </div>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Gradient</span>
      <div class="flex items-center gap-4">
        <ColorSwatch
          v-for="color in colors"
          :key="`gradient-${color}`"
          :color="color"
          size="xl"
          :render-style="gradient"
        />
      </div>
    </div>
  </div>
</template>
