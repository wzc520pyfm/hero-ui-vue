<script setup lang="ts">
import { Avatar } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4">
    <Avatar v-for="size in ['sm', 'md', 'lg'] as const" :key="size" :size="size">
      <Avatar.Image alt="Blue" src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg" />
      <Avatar.Fallback>B</Avatar.Fallback>
    </Avatar>
  </div>
</template>
