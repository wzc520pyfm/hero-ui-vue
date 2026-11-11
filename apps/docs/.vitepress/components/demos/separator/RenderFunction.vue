<script setup lang="ts">
import { Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="max-w-md">
    <h4 class="font-medium">Hero UI Vue Components</h4>
    <Separator as="div" class="my-4" data-custom="foo" />
    <div class="flex h-5 items-center space-x-4 text-sm">
      <div>Blog</div>
      <Separator as="div" orientation="vertical" data-custom="foo" />
      <div>Docs</div>
    </div>
  </div>
</template>
