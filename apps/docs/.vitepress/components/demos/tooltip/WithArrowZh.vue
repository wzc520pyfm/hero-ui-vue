<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4">
    <Tooltip :delay="0">
      <Button variant="secondary">带箭头</Button>
      <Tooltip.Content show-arrow>
        <Tooltip.Arrow />
        <p>带箭头指示器的工具提示</p>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Button variant="primary">自定义偏移</Button>
      <Tooltip.Content show-arrow :offset="12">
        <Tooltip.Arrow />
        <p>与触发器的自定义偏移</p>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
