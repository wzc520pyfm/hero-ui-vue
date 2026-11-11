<script setup lang="ts">
import { ColorSlider } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex h-48 gap-4">
    <ColorSlider aria-label="Hue" channel="hue" default-value="hsl(0, 100%, 50%)" orientation="vertical">
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <ColorSlider aria-label="Saturation" channel="saturation" default-value="hsl(0, 100%, 50%)" orientation="vertical">
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <ColorSlider aria-label="Lightness" channel="lightness" default-value="hsl(0, 100%, 50%)" orientation="vertical">
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
  </div>
</template>
