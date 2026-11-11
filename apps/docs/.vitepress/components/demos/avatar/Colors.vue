<script setup lang="ts">
import { Avatar } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4">
    <Avatar v-for="color in ['default', 'accent', 'success', 'warning', 'danger'] as const" :key="color" :color="color">
      <Avatar.Fallback>A</Avatar.Fallback>
    </Avatar>
  </div>
</template>
