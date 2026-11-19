<script setup lang="ts">
import { ColorSwatch } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-3">
    <ColorSwatch as="div" aria-label="蓝色" color="#0485F7" data-custom="blue" />
    <ColorSwatch as="div" aria-label="红色" color="#EF4444" data-custom="red" />
    <ColorSwatch as="div" aria-label="琥珀色" color="#F59E0B" data-custom="amber" />
    <ColorSwatch as="div" aria-label="绿色" color="#10B981" data-custom="green" />
    <ColorSwatch as="div" aria-label="品红" color="#D946EF" data-custom="fuchsia" />
  </div>
</template>
