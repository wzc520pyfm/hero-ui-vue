<script setup lang="ts">
import { Typography } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-xl flex-col gap-4">
    <Typography as="h2" type="h1">H1 视觉样式，h2 语义元素</Typography>
    <Typography as="span">
      The official render prop maps to <code>as</code>, which swaps the underlying element while preserving typography styles.
    </Typography>
  </div>
</template>
