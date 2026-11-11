<script setup lang="ts">
import { Skeleton } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="w-full max-w-sm space-y-3">
    <Skeleton class="h-4 w-5/6 rounded-lg" />
    <Skeleton class="h-4 w-full rounded-lg" />
    <Skeleton class="h-4 w-4/6 rounded-lg" />
  </div>
</template>
