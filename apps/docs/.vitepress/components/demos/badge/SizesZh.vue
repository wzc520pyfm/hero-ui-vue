<script setup lang="ts">
import { Avatar, Badge } from "@hero-ui-vue/vue";

const AVATAR_URL = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg";
const sizes = ["sm", "md", "lg"] as const;
</script>
<template>
  <div class="flex items-center gap-6">
    <Badge.Anchor v-for="size in sizes" :key="size">
      <Avatar :size="size">
        <Avatar.Image alt="头像" :src="AVATAR_URL" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Badge color="danger" :size="size">5</Badge>
    </Badge.Anchor>
  </div>
</template>
