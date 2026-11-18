<script setup lang="ts">
import { ColorSlider, Label } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>
<template>
  <ColorSlider class="w-full max-w-xs" default-value="hsl(0, 100%, 50%)" channel="hue" v-bind="$attrs">
    <Label>Hue</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>
