<script setup lang="ts">
import { Typography } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-xl flex-col gap-4">
    <Typography as="h2" type="h1">H1 视觉样式，h2 语义元素</Typography>
    <Typography as="span">
      as prop 可更换底层元素，同时保留 HeroUI 的 props 与样式。
    </Typography>
  </div>
</template>
