<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
import { CircleInfoIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex items-center gap-4">
    <Tooltip :delay="0">
      <Button variant="secondary">悬停查看</Button>
      <Tooltip.Content data-custom="foo">
        <p>这是一个工具提示</p>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Button is-icon-only aria-label="更多信息" variant="tertiary">
        <CircleInfoIcon />
      </Button>
      <Tooltip.Content data-custom="foo">
        <p>更多信息</p>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
