<script setup lang="ts">
import { ColorSlider, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <ColorSlider
    as="div"
    channel="hue"
    class="w-full max-w-xs"
    data-custom="foo"
    default-value="hsl(0, 100%, 50%)"
  >
    <Label>色相</Label>
    <ColorSlider.Output />
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>
