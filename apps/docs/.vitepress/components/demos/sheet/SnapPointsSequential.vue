<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
const snapPoints = [0.3, 0.6, 1];
</script>
<template>
  <Sheet :snap-points="snapPoints">
    <Sheet.Trigger>
      <Button variant="secondary">Sequential snap points</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.Header>
            <Sheet.Heading>Sequential snap points</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p class="text-sm text-muted">
              Fractions of the viewport (0.3, 0.6) with a trailing full-height sentinel. The Vue
              port uses the first snap as the initial CSS height.
            </p>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
