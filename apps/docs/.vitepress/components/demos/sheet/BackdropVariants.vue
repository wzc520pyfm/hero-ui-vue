<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";

const variants = ["opaque", "blur", "transparent"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="v in variants" :key="v">
      <Sheet.Trigger>
        <Button variant="secondary">{{ v.charAt(0).toUpperCase() + v.slice(1) }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop :variant="v">
        <Sheet.Content class="mx-auto max-h-[95vh] max-w-[420px]">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header>
              <Sheet.Heading>Backdrop: {{ v.charAt(0).toUpperCase() + v.slice(1) }}</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-muted">This sheet uses the <code class="text-foreground">{{ v }}</code> backdrop variant.</p>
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
