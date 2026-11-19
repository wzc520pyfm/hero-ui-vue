<script setup lang="ts">
import { Avatar } from "@hero-ui-vue/vue";
const SRC = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg";
</script>
<template>
  <Avatar>
    <!-- Official asChild / Next.js Image maps to Avatar.Image's default slot. -->
    <Avatar.Image :src="SRC">
      <img :src="SRC" alt="约翰·多伊" width="40" height="40" />
    </Avatar.Image>
    <Avatar.Fallback>JD</Avatar.Fallback>
  </Avatar>
</template>
