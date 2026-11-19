<script setup lang="ts">
import { ColorSlider, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <ColorSlider is-disabled channel="hue" default-value="hsl(200, 100%, 50%)" class="w-full max-w-xs">
    <Label>色相</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>
