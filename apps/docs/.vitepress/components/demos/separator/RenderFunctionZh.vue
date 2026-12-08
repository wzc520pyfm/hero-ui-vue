<script setup lang="ts">
import { Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="max-w-md">
    <div class="space-y-1">
      <h4 class="text-base font-medium">HeroUI v3 组件</h4>
      <p class="text-sm text-muted">美观、快速、现代的 React UI 库。</p>
    </div>
    <Separator as="div" class="my-4" data-custom="foo" />
    <div class="text-sm flex h-5 items-center space-x-4">
      <div>博客</div>
      <Separator as="div" orientation="vertical" data-custom="foo" />
      <div>文档</div>
      <Separator as="div" orientation="vertical" data-custom="foo" />
      <div>源码</div>
    </div>
  </div>
</template>
