<script setup lang="ts">
import { ref } from "vue";
import { Button, Sheet } from "@hero-ui-vue/vue";

const isOpen = ref(false);
</script>
<template>
  <div class="flex flex-col items-start gap-4">
    <div class="flex items-center gap-3">
      <Button size="sm" variant="secondary" @press="isOpen = true">Open Sheet</Button>
      <Button size="sm" variant="secondary" @press="isOpen = !isOpen">Toggle</Button>
      <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ isOpen ? "open" : "closed" }}</span></p>
    </div>

    <Sheet v-model:is-open="isOpen">
      <Sheet.Backdrop>
        <Sheet.Content class="mx-auto max-w-[420px]">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header>
              <Sheet.Heading>Controlled Sheet</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-muted">This sheet is controlled via <code>v-model:is-open</code> (official <code>isOpen</code> and <code>onOpenChange</code>) props. The parent manages the state externally.</p>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close>
                <Button>Close</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
