<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";

const placements = ["bottom", "top", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="p in placements" :key="p" is-detached :placement="p">
      <Sheet.Trigger>
        <Button variant="secondary">{{ p.charAt(0).toUpperCase() + p.slice(1) }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content :class="p === 'left' || p === 'right' ? 'w-[310px]' : 'mx-auto max-w-[420px]'">
          <Sheet.Dialog :class="p === 'left' || p === 'right' ? 'h-full' : undefined">
            <Sheet.Handle v-if="p === 'bottom'" />
            <Sheet.Body class="flex flex-col gap-4 py-5">
              <Sheet.Heading>Detached {{ p }}</Sheet.Heading>
              <p class="text-sm text-muted">The sheet floats away from the viewport edge with rounded corners on all sides.</p>
            </Sheet.Body>
            <Sheet.Handle v-if="p === 'top'" />
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
