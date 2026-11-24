<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";

// Official Scrollable Content opens fully revealed. It does not pass snapPoints.
// Twenty long paragraphs overflow the 95vh panel, and Sheet.Body scrolls.
const paragraphs = Array.from(
  { length: 20 },
  (_, index) =>
    `Paragraph ${index + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Donec nec vestibulum libero.`,
);
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Terms &amp; Conditions</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="mx-auto max-h-[95vh] max-w-[420px]">
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Terms &amp; Conditions</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p v-for="(paragraph, index) in paragraphs" :key="index" class="mb-3 text-sm text-muted">
              {{ paragraph }}
            </p>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="secondary">Decline</Button>
            </Sheet.Close>
            <Sheet.Close>
              <Button variant="secondary">Accept</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
