<script setup lang="ts">
import { ref } from "vue";
import { ColorSlider, ColorSwatch, Label, parseColor } from "@hero-ui-vue/vue";

const color = ref(parseColor("hsl(0, 100%, 50%)"));
</script>
<template>
  <div class="flex w-full max-w-xs flex-col gap-4">
    <ColorSlider channel="hue" v-model="color">
      <Label>Hue</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <ColorSlider channel="saturation" v-model="color">
      <Label>Saturation</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <ColorSlider channel="lightness" v-model="color">
      <Label>Lightness</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <div class="flex items-center gap-2">
      <ColorSwatch :color="color" size="sm" />
      <p class="text-sm text-muted">
        Current color: <code class="font-mono">{{ color.toString("hsl") }}</code>
      </p>
    </div>
  </div>
</template>
