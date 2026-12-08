<script setup lang="ts">
import { Avatar } from "@hero-ui-vue/vue";

const items = [
  { color: "default" as const, fallback: "DF" },
  { color: "accent" as const, fallback: "AC" },
  { color: "success" as const, fallback: "SC" },
  { color: "warning" as const, fallback: "WR" },
  { color: "danger" as const, fallback: "DG" },
];
</script>
<template>
  <div class="flex items-center gap-4">
    <Avatar v-for="item in items" :key="item.color" :color="item.color">
      <Avatar.Fallback>{{ item.fallback }}</Avatar.Fallback>
    </Avatar>
  </div>
</template>
