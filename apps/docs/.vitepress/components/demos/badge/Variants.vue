<script setup lang="ts">
import { Badge } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap items-center gap-6">
    <Badge v-for="variant in ['primary', 'secondary'] as const" :key="variant" :variant="variant">
      <Badge.Anchor><div class="h-10 w-10 rounded-medium bg-default" /></Badge.Anchor>
      <Badge.Label>5</Badge.Label>
    </Badge>
  </div>
</template>
