<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";

const placements = ["bottom", "top", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="p in placements" :key="p" :placement="p">
      <Sheet.Trigger>
        <Button variant="secondary">{{ p.charAt(0).toUpperCase() + p.slice(1) }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop variant="blur">
        <Sheet.Content :class="p === 'left' || p === 'right' ? 'w-[400px]' : undefined">
          <Sheet.Dialog>
            <Sheet.CloseTrigger />
            <Sheet.Handle v-if="p === 'bottom'" />
            <Sheet.Header>
              <Sheet.Heading>{{ p.charAt(0).toUpperCase() + p.slice(1) }} Sheet</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-muted">This sheet slides in from the <strong>{{ p }}</strong> edge of the screen with a smooth spring-like animation.</p>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close>
                <Button variant="secondary">Cancel</Button>
              </Sheet.Close>
              <Sheet.Close>
                <Button variant="secondary">Done</Button>
              </Sheet.Close>
            </Sheet.Footer>
            <Sheet.Handle v-if="p === 'top'" />
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
