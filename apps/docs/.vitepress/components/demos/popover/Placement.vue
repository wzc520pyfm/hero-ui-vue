<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
const placements = ["top", "bottom", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap items-center justify-center gap-4 py-16">
    <Popover v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ placement }}</Button>
      <Popover.Content class="max-w-48" :placement="placement">
        <Popover.Dialog>
          <Popover.Arrow />
          <p class="text-sm">Placement: {{ placement }}</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
