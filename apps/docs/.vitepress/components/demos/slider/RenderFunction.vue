<script setup lang="ts">
import { Label, Slider } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official render={(props) => <div {...props} data-custom="foo" />} maps to as + fallthrough attrs. -->
  <Slider class="w-full max-w-xs" :default-value="30" as="div" data-custom="foo">
    <Label>Volume</Label>
    <Slider.Output />
    <Slider.Track>
      <Slider.Fill />
      <Slider.Thumb />
    </Slider.Track>
  </Slider>
</template>
