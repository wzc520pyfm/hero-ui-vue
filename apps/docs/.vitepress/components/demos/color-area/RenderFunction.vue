<script setup lang="ts">
import { ColorArea } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- React `render={(props) => <div {...props} data-custom="slider" />}` maps to `as` plus fallthrough attributes. -->
  <ColorArea as="div" data-custom="slider" default-value="rgb(116, 52, 255)">
    <ColorArea.Thumb as="div" data-custom="thumb" />
  </ColorArea>
</template>
