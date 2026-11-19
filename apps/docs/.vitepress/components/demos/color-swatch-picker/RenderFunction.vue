<script setup lang="ts">
import { ColorSwatchPicker } from "@hero-ui-vue/vue";

const colors = ["#F43F5E", "#D946EF", "#8B5CF6", "#3B82F6", "#06B6D4", "#10B981", "#84CC16"];
</script>
<template>
  <!-- React `render={(props) => <div {...props} data-custom="foo" />}` maps to `as` plus fallthrough attributes. -->
  <ColorSwatchPicker as="div" data-custom="foo">
    <ColorSwatchPicker.Item v-for="color in colors" :key="color" :color="color">
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  </ColorSwatchPicker>
</template>
