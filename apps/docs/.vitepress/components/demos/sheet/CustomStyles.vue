<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Custom styles</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop class="bg-black/50">
      <Sheet.Content>
        <Sheet.Dialog class="rounded-t-3xl border-t border-accent/30">
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading class="text-xl">Custom styles</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <p>Pass Tailwind classes to any part with <code>class</code>.</p>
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
