<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Open sheet</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="mx-auto max-w-lg">
        <Sheet.Dialog class="rounded-t-3xl border border-border">
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header class="text-center">
            <Sheet.Heading>Details</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body class="px-6 pb-6">Sheet content</Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
