<script setup lang="ts">
import { Typography } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-xl flex-col gap-4">
    <Typography.Heading :level="1">仪表盘</Typography.Heading>
    <Typography.Paragraph>
      Convenience primitives are thin wrappers over Typography, so you can choose explicit composition without learning a second styling system.
    </Typography.Paragraph>
    <Typography.Paragraph color="muted" size="sm">
      Paragraph 支持 base、sm 和 xs 尺寸。
    </Typography.Paragraph>
    <Typography.Code>Typography.Code</Typography.Code>
  </div>
</template>
