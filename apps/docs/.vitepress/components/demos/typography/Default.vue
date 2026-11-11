<script setup lang="ts">
import { Typography } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-xl flex-col gap-4">
    <Typography type="h1">Build better interfaces</Typography>
    <Typography type="h2">Typography that stays semantic</Typography>
    <Typography type="h3">Composable by default</Typography>
    <Typography type="h4">Small heading</Typography>
    <Typography>
      Hero UI Vue Typography keeps semantic typography types and maps the official render prop to the <code>as</code> prop.
    </Typography>
    <Typography color="muted" type="body-sm">
      Smaller muted body copy for secondary descriptions.
    </Typography>
    <Typography type="code">pnpm add @heroui/styles</Typography>
  </div>
</template>
