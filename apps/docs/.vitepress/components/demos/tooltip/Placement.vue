<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="grid grid-cols-3 gap-4">
    <div />
    <Tooltip :delay="0">
      <Button class="w-full" variant="tertiary">Top</Button>
      <Tooltip.Content show-arrow placement="top">
        <Tooltip.Arrow />
        <p>Top placement</p>
      </Tooltip.Content>
    </Tooltip>
    <div />
    <Tooltip :delay="0">
      <Button class="w-full" variant="tertiary">Left</Button>
      <Tooltip.Content show-arrow placement="left">
        <Tooltip.Arrow />
        <p>Left placement</p>
      </Tooltip.Content>
    </Tooltip>
    <div class="flex items-center justify-center">
      <span class="text-sm text-muted">Hover buttons</span>
    </div>
    <Tooltip :delay="0">
      <Button class="w-full" variant="tertiary">Right</Button>
      <Tooltip.Content show-arrow placement="right">
        <Tooltip.Arrow />
        <p>Right placement</p>
      </Tooltip.Content>
    </Tooltip>
    <div />
    <Tooltip :delay="0">
      <Button class="w-full" variant="tertiary">Bottom</Button>
      <Tooltip.Content show-arrow placement="bottom">
        <Tooltip.Arrow />
        <p>Bottom placement</p>
      </Tooltip.Content>
    </Tooltip>
    <div />
  </div>
</template>
