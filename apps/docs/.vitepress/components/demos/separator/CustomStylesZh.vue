<script setup lang="ts">
import { Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="max-w-xs space-y-4">
    <p class="text-sm font-medium text-foreground">账户设置</p>
    <Separator class="bg-separator-secondary" />
    <div class="flex items-center gap-3 text-sm text-muted">
      <span>个人资料</span>
      <Separator class="h-4 bg-separator" orientation="vertical" />
      <span>账单</span>
      <Separator class="h-4 bg-separator" orientation="vertical" />
      <span>安全</span>
    </div>
  </div>
</template>
