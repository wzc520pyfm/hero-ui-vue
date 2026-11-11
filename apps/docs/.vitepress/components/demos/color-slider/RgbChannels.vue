<script setup lang="ts">
import { ref } from "vue";
import { ColorSlider, ColorSwatch, Label, parseColor } from "@hero-ui-vue/vue";

const color = ref(parseColor("rgb(255, 100, 50)"));
</script>
<template>
  <div class="flex w-full max-w-xs flex-col gap-4">
    <ColorSlider channel="red" v-model="color">
      <Label>Red</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <ColorSlider channel="green" v-model="color">
      <Label>Green</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <ColorSlider channel="blue" v-model="color">
      <Label>Blue</Label>
      <ColorSlider.Output />
      <ColorSlider.Track>
        <ColorSlider.Thumb />
      </ColorSlider.Track>
    </ColorSlider>
    <div class="flex items-center gap-2">
      <ColorSwatch :color="color" size="sm" />
      <p class="text-sm text-muted">
        Current color: <code class="font-mono">{{ color.toString("rgb") }}</code>
      </p>
    </div>
  </div>
</template>
