<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
</script>
<template>
  <Tooltip :delay="0">
    <Button>Custom styles</Button>
    <Tooltip.Content class="rounded-full bg-accent px-3 py-1 text-accent-foreground" show-arrow>
      <Tooltip.Arrow />
      <p>Styled tooltip</p>
    </Tooltip.Content>
  </Tooltip>
</template>
