<script setup lang="ts">
import { Badge } from "@hero-ui-vue/vue";
const colors = ["default", "accent", "success", "warning", "danger"] as const;
</script>
<template>
  <div class="flex flex-wrap items-center gap-6">
    <Badge v-for="color in colors" :key="color" :color="color">
      <Badge.Anchor><div class="h-10 w-10 rounded-medium bg-default" /></Badge.Anchor>
      <Badge.Label>5</Badge.Label>
    </Badge>
  </div>
</template>
