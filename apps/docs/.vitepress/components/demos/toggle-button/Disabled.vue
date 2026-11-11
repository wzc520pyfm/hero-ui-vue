<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <ToggleButton is-disabled>Off</ToggleButton>
    <ToggleButton is-disabled default-selected>On</ToggleButton>
  </div>
</template>
