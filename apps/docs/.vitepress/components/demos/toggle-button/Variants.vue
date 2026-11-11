<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <ToggleButton>Primary</ToggleButton>
    <ToggleButton variant="secondary">Secondary</ToggleButton>
    <ToggleButton variant="tertiary">Tertiary</ToggleButton>
    <ToggleButton variant="outline">Outline</ToggleButton>
    <ToggleButton variant="ghost">Ghost</ToggleButton>
  </div>
</template>
