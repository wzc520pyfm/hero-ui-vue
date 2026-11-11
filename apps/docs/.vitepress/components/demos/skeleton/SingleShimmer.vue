<script setup lang="ts">
import { Skeleton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-full max-w-sm items-center gap-3">
    <Skeleton class="h-12 w-12 shrink-0 rounded-full" />
    <div class="flex-1 space-y-2">
      <Skeleton class="h-3 w-40 rounded-lg" />
      <Skeleton class="h-3 w-24 rounded-lg" />
    </div>
  </div>
</template>
