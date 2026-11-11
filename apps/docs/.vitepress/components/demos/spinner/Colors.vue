<script setup lang="ts">
import { Spinner } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap items-center gap-4">
    <Spinner v-for="color in ['current', 'default', 'accent', 'success', 'warning', 'danger'] as const" :key="color" :color="color" />
  </div>
</template>
