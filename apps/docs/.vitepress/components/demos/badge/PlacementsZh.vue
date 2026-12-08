<script setup lang="ts">
import { Avatar, Badge } from "@hero-ui-vue/vue";

const AVATAR_URL = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg";
const placements = ["top-right", "top-left", "bottom-right", "bottom-left"] as const;
const placementLabels: Record<(typeof placements)[number], string> = {
  "bottom-left": "左下",
  "bottom-right": "右下",
  "top-left": "左上",
  "top-right": "右上",
};
</script>
<template>
  <div class="flex items-center gap-8">
    <div v-for="placement in placements" :key="placement" class="flex flex-col items-center gap-2">
      <Badge.Anchor>
        <Avatar>
          <Avatar.Image alt="头像" :src="AVATAR_URL" />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
        <Badge color="accent" :placement="placement" size="sm" />
      </Badge.Anchor>
      <span class="text-xs text-muted">{{ placementLabels[placement] }}</span>
    </div>
  </div>
</template>
