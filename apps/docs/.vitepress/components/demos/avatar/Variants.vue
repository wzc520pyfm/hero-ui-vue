<script setup lang="ts">
import { Avatar, Separator } from "@hero-ui-vue/vue";
import { Person } from "./icons";

const colors = ["accent", "default", "success", "warning", "danger"] as const;

const imageSrcs = [
  "https://img.heroui.chat/image/avatar?w=400&h=400&u=3",
  "https://img.heroui.chat/image/avatar?w=400&h=400&u=4",
  "https://img.heroui.chat/image/avatar?w=400&h=400&u=5",
  "https://img.heroui.chat/image/avatar?w=400&h=400&u=8",
  "https://img.heroui.chat/image/avatar?w=400&h=400&u=16",
];

const variants = [
  { label: "letter", type: "letter" as const },
  { label: "letter soft", type: "letter-soft" as const },
  { label: "icon", type: "icon" as const },
  { label: "icon soft", type: "icon-soft" as const },
  { label: "img", type: "img" as const },
];
</script>
<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-3">
      <div class="w-24 shrink-0" />
      <div
        v-for="color in colors"
        :key="color"
        class="flex w-20 shrink-0 items-center justify-center"
      >
        <span class="text-xs text-muted capitalize">{{ color }}</span>
      </div>
    </div>

    <Separator />

    <div
      v-for="variant in variants"
      :key="variant.label"
      class="flex items-center gap-3"
    >
      <div class="w-24 shrink-0 text-sm text-muted">{{ variant.label }}</div>
      <div
        v-for="(color, colorIndex) in colors"
        :key="color"
        class="flex w-20 shrink-0 items-center justify-center"
      >
        <Avatar
          :color="color"
          :variant="variant.type.includes('soft') ? 'soft' : undefined"
        >
          <template v-if="variant.type === 'img'">
            <Avatar.Image
              :alt="`Avatar ${color}`"
              :src="imageSrcs[colorIndex]"
            />
            <Avatar.Fallback>{{ color.charAt(0).toUpperCase() }}</Avatar.Fallback>
          </template>
          <Avatar.Fallback v-else-if="variant.type === 'letter' || variant.type === 'letter-soft'">
            AG
          </Avatar.Fallback>
          <Avatar.Fallback v-else>
            <Person />
          </Avatar.Fallback>
        </Avatar>
      </div>
    </div>
  </div>
</template>
