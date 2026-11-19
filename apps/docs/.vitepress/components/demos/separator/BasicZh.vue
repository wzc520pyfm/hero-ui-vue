<script setup lang="ts">
import { Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="max-w-md">
    <div class="space-y-1">
      <h4 class="font-medium">Hero UI Vue Components</h4>
      <p class="text-sm text-muted">Beautiful, fast and modern Vue UI library.</p>
    </div>
    <Separator class="my-4" />
    <div class="flex h-5 items-center space-x-4 text-sm">
      <div>博客</div>
      <Separator orientation="vertical" />
      <div>文档</div>
      <Separator orientation="vertical" />
      <div>源码</div>
    </div>
  </div>
</template>
