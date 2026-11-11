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
              Official React Aria fade-from-a-detent physics is simplified in this port; the public
              <code>snapPoints</code> API and backdrop variants remain.
            </p>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
