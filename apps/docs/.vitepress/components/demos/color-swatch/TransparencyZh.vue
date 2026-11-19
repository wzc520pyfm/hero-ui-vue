<script setup lang="ts">
import { ColorSwatch } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-3">
    <ColorSwatch color-name="100% 不透明度" color="rgba(4, 133, 247, 1)" />
    <ColorSwatch color-name="75% 不透明度" color="rgba(4, 133, 247, 0.75)" />
    <ColorSwatch color-name="50% 不透明度" color="rgba(4, 133, 247, 0.5)" />
    <ColorSwatch color-name="25% 不透明度" color="rgba(4, 133, 247, 0.25)" />
    <ColorSwatch color-name="0% 不透明度" color="rgba(4, 133, 247, 0)" />
  </div>
</template>
