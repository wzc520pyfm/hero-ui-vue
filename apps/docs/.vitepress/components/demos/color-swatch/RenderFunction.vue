<script setup lang="ts">
import { ColorSwatch } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-3">
    <ColorSwatch as="div" aria-label="Blue" color="#0485F7" data-custom="blue" />
    <ColorSwatch as="div" aria-label="Red" color="#EF4444" data-custom="red" />
    <ColorSwatch as="div" aria-label="Amber" color="#F59E0B" data-custom="amber" />
    <ColorSwatch as="div" aria-label="Green" color="#10B981" data-custom="green" />
    <ColorSwatch as="div" aria-label="Fuchsia" color="#D946EF" data-custom="fuchsia" />
  </div>
</template>
