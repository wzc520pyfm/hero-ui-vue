<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet is-detached>
    <Sheet.Trigger>
      <Button variant="secondary">Detached sheet</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Detached</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p>
              <code>isDetached</code> insets the sheet from the viewport edge and rounds the
              corners. This matches official <code>isDetached</code> on the Root.
            </p>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button class="w-full">Done</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
