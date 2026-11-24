<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet :snap-points="['120px', '50%', 1]">
    <Sheet.Trigger>
      <Button variant="secondary">Custom fade</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop variant="opaque">
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.Header>
            <Sheet.Heading>Custom fade</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p class="text-sm text-muted">
              The backdrop stays clear through 120px and 50%, then fades in as the sheet expands
              to full height. A trailing <code>1</code> is the implicit full sheet and is dropped.
            </p>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
