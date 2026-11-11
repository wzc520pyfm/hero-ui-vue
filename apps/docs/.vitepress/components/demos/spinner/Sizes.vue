<script setup lang="ts">
import { Spinner } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap items-center gap-4">
    <Spinner v-for="size in ['sm', 'md', 'lg'] as const" :key="size" :size="size" />
  </div>
</template>
