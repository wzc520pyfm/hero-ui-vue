<script setup lang="ts">
import { Typography } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-xl flex-col gap-4">
    <Typography type="h1">打造更出色的界面</Typography>
    <Typography type="h2">保持语义化的排版</Typography>
    <Typography type="h3">默认可组合</Typography>
    <Typography type="h4">小标题</Typography>
    <Typography>
      Hero UI Vue Typography keeps semantic typography types and maps the official render prop to the <code>as</code> prop.
    </Typography>
    <Typography color="muted" type="body-sm">
      用于次要说明的较小弱化正文。
    </Typography>
    <Typography type="code">pnpm add @heroui/styles</Typography>
  </div>
</template>
