<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
const placements = ["top", "bottom", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap items-center justify-center gap-4 py-12">
    <Tooltip v-for="placement in placements" :key="placement" :delay="0">
      <Button variant="secondary">{{ placement }}</Button>
      <Tooltip.Content :placement="placement" show-arrow>
        <Tooltip.Arrow />
        <p>Placement: {{ placement }}</p>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
