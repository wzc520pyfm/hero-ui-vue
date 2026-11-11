<script setup lang="ts">
import { Skeleton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <div v-for="item in 3" :key="item" class="flex items-center gap-3">
      <Skeleton class="h-10 w-10 shrink-0 rounded-full" />
      <div class="flex-1 space-y-2">
        <Skeleton class="h-3 w-3/4 rounded-lg" />
        <Skeleton class="h-3 w-1/2 rounded-lg" />
      </div>
    </div>
  </div>
</template>
