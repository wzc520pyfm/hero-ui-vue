<script setup lang="ts">
import { Badge } from "@hero-ui-vue/vue";
const placements = ["top-right", "top-left", "bottom-right", "bottom-left"] as const;
</script>
<template>
  <div class="flex flex-wrap items-center gap-8">
    <Badge v-for="placement in placements" :key="placement" :placement="placement">
      <Badge.Anchor><div class="h-10 w-10 rounded-medium bg-default" /></Badge.Anchor>
      <Badge.Label>5</Badge.Label>
    </Badge>
  </div>
</template>
