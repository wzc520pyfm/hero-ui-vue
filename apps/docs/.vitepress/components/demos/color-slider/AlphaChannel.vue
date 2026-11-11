<script setup lang="ts">
import { ColorSlider, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <ColorSlider channel="alpha" default-value="hsla(0, 100%, 50%, 0.5)" class="w-full max-w-xs">
    <Label>Alpha</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>
