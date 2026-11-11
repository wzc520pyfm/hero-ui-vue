<script setup lang="ts">
import { ref } from "vue";
import { Button, Sheet } from "@hero-ui-vue/vue";
const isOpen = ref(false);
</script>
<template>
  <div class="flex flex-col items-start gap-3">
    <p class="text-sm text-muted">
      Official open state lives on Root. Vue uses <code>v-model:is-open</code> +
      <code>@open-change</code> / <code>@close</code>.
    </p>
    <div class="flex gap-2">
      <Button size="sm" variant="secondary" @press="isOpen = true">Open</Button>
      <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">Toggle</Button>
    </div>
    <Sheet v-model:is-open="isOpen">
      <Sheet.Backdrop>
        <Sheet.Content>
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header>
              <Sheet.Heading>Controlled sheet</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p>Status: <code>{{ isOpen ? "open" : "closed" }}</code></p>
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
