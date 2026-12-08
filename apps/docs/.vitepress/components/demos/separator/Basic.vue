<script setup lang="ts">
import { Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="max-w-md">
    <div class="space-y-1">
      <h4 class="text-base font-medium">HeroUI v3 Components</h4>
      <p class="text-sm text-muted">Beautiful, fast and modern React UI library.</p>
    </div>
    <Separator class="my-4" />
    <div class="text-sm flex h-5 items-center space-x-4">
      <div>Blog</div>
      <Separator orientation="vertical" />
      <div>Docs</div>
      <Separator orientation="vertical" />
      <div>Source</div>
    </div>
  </div>
</template>
