<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
const placements = ["bottom", "top", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="placement in placements" :key="placement">
      <Sheet.Trigger>
        <Button variant="secondary">{{ placement }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content :placement="placement">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header>
              <Sheet.Heading>Placement: {{ placement }}</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p>This sheet slides in from the <code>{{ placement }}</code> edge.</p>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close>
                <Button class="w-full">Close</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
