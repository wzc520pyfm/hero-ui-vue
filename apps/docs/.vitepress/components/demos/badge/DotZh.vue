<script setup lang="ts">
import { Avatar, Badge } from "@hero-ui-vue/vue";

const AVATAR_URL = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg";
const colors = ["accent", "success", "warning", "danger"] as const;
</script>
<template>
  <div class="flex items-center gap-6">
    <Badge.Anchor v-for="color in colors" :key="color">
      <Avatar>
        <Avatar.Image alt="头像" :src="AVATAR_URL" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Badge :color="color" placement="bottom-right" size="sm" />
    </Badge.Anchor>
  </div>
</template>
