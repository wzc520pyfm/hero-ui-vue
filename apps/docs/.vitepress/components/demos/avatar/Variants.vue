<script setup lang="ts">
import { Avatar } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4">
    <Avatar v-for="variant in ['solid', 'soft'] as const" :key="variant" :variant="variant">
      <Avatar.Fallback>A</Avatar.Fallback>
    </Avatar>
  </div>
</template>
