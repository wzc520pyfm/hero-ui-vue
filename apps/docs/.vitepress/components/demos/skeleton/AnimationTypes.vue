<script setup lang="ts">
import { Skeleton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <Skeleton animation-type="shimmer" class="h-10 rounded-lg" />
    <Skeleton animation-type="pulse" class="h-10 rounded-lg" />
    <Skeleton animation-type="none" class="h-10 rounded-lg" />
  </div>
</template>
