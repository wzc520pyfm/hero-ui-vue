<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Scrollable content</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Scrollable body</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p v-for="n in 24" :key="n" class="mb-3 text-sm text-muted">
              Row {{ n }}. Body content scrolls after the sheet is expanded.
            </p>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
