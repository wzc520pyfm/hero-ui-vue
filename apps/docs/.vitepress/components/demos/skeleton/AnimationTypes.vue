<script setup lang="ts">
import { Skeleton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="grid w-full max-w-xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <div class="space-y-2">
      <p class="truncate text-xs text-muted">Shimmer</p>
      <div class="shadow-panel space-y-3 rounded-lg bg-transparent p-4">
        <Skeleton animation-type="shimmer" class="h-20 rounded-lg" />
        <Skeleton animation-type="shimmer" class="h-3 w-3/5 rounded-lg" />
        <Skeleton animation-type="shimmer" class="h-3 w-4/5 rounded-lg" />
      </div>
    </div>

    <div class="space-y-2">
      <p class="truncate text-xs text-muted">Pulse</p>
      <div class="shadow-panel space-y-3 rounded-lg bg-transparent p-4">
        <Skeleton animation-type="pulse" class="h-20 rounded-lg" />
        <Skeleton animation-type="pulse" class="h-3 w-3/5 rounded-lg" />
        <Skeleton animation-type="pulse" class="h-3 w-4/5 rounded-lg" />
      </div>
    </div>

    <div class="space-y-2">
      <p class="truncate text-xs text-muted">None</p>
      <div class="shadow-panel space-y-3 rounded-lg bg-transparent p-4">
        <Skeleton animation-type="none" class="h-20 rounded-lg" />
        <Skeleton animation-type="none" class="h-3 w-3/5 rounded-lg" />
        <Skeleton animation-type="none" class="h-3 w-4/5 rounded-lg" />
      </div>
    </div>
  </div>
</template>
