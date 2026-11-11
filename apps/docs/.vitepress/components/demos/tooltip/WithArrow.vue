<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
</script>
<template>
  <Tooltip :delay="0">
    <Button variant="secondary">With arrow</Button>
    <Tooltip.Content show-arrow>
      <Tooltip.Arrow />
      <p>Tooltip with an arrow</p>
    </Tooltip.Content>
  </Tooltip>
</template>
