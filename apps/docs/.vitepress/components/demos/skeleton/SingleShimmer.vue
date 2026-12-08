<script setup lang="ts">
import { Skeleton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="skeleton--shimmer relative grid w-full max-w-xl grid-cols-3 gap-4 overflow-hidden rounded-xl">
    <Skeleton animation-type="none" class="h-24 rounded-xl" />
    <Skeleton animation-type="none" class="h-24 rounded-xl" />
    <Skeleton animation-type="none" class="h-24 rounded-xl" />
  </div>
</template>
