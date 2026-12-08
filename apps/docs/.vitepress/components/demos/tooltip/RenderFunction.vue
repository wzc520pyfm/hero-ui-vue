<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
import { CircleInfoIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex items-center gap-4">
    <Tooltip :delay="0">
      <Button variant="secondary">Hover me</Button>
      <Tooltip.Content data-custom="foo">
        <p>This is a tooltip</p>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Button is-icon-only aria-label="More information" variant="tertiary">
        <CircleInfoIcon />
      </Button>
      <Tooltip.Content data-custom="foo">
        <p>More information</p>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
