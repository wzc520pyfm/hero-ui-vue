<script setup lang="ts">
import { Badge } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap items-center gap-6">
    <Badge color="success">
      <Badge.Anchor><div class="h-10 w-10 rounded-medium bg-default" /></Badge.Anchor>
    </Badge>
    <Badge color="danger">
      <Badge.Anchor><div class="h-10 w-10 rounded-medium bg-default" /></Badge.Anchor>
    </Badge>
  </div>
</template>
