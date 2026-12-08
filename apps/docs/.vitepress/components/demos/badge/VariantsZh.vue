<script setup lang="ts">
import { Avatar, Badge, Separator } from "@hero-ui-vue/vue";

const AVATAR_URL = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg";
const variants = ["primary", "secondary", "soft"] as const;
const variantLabels: Record<(typeof variants)[number], string> = {
  primary: "主色",
  secondary: "次色",
  soft: "柔和",
};
const colors = ["accent", "default", "success", "warning", "danger"] as const;
</script>
<template>
  <div class="flex flex-col gap-8">
    <template v-for="(variant, index) in variants" :key="variant">
      <div class="flex flex-col gap-4">
        <h3 class="text-sm font-semibold text-muted">{{ variantLabels[variant] }}</h3>
        <div class="flex items-center gap-6">
          <Badge.Anchor v-for="color in colors" :key="color">
            <Avatar>
              <Avatar.Image alt="头像" :src="AVATAR_URL" />
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
            <Badge :color="color" size="sm" :variant="variant">5</Badge>
          </Badge.Anchor>
        </div>
      </div>
      <Separator v-if="index < variants.length - 1" />
    </template>
  </div>
</template>
