<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet :is-dismissable="false">
    <Sheet.Trigger>
      <Button variant="secondary">Non-dismissable</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Non-dismissable sheet</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p>Dismissing from the backdrop is disabled. Use Close, CloseTrigger, or a button with <code>slot="close"</code>.</p>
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
</template>
