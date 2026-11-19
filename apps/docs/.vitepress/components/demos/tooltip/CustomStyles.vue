<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
</script>
<template>
  <Tooltip :delay="0">
    <Tooltip.Trigger>
      <Button variant="secondary">Share link</Button>
    </Tooltip.Trigger>
    <Tooltip.Content
      class="rounded-lg border border-border/80 bg-surface px-2.5 py-1 text-xs text-foreground shadow-sm"
    >
      <p>Copied to clipboard</p>
    </Tooltip.Content>
  </Tooltip>
</template>
