<script setup lang="ts">
import { ref } from "vue";
import { AlertDialog, Button, useOverlayState } from "@hero-ui-vue/vue";

const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With v-model:is-open</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">Control the alert dialog using Vue's <code class="text-foreground">ref</code> + <code class="text-foreground">v-model:is-open</code> (official React <code>useState</code> / <code>isOpen</code> + <code>onOpenChange</code>). Perfect for basic use cases.</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ isOpen ? "open" : "closed" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="isOpen = true">Open Dialog</Button>
          <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">Toggle</Button>
        </div>
      </div>

      <AlertDialog.Backdrop v-model:is-open="isOpen">
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent" />
              <AlertDialog.Heading>Controlled with v-model:is-open</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This alert dialog is controlled by Vue's <code>ref</code>. Pass <code>v-model:is-open</code> on Backdrop (official <code>isOpen</code> + <code>onOpenChange</code>) to manage the dialog state externally.</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </div>

    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With useOverlayState()</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">Use the <code class="text-foreground">useOverlayState</code> hook for a cleaner API with convenient methods like <code>open()</code>, <code>close()</code>, and <code>toggle()</code>.</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ state.isOpen ? "open" : "closed" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="state.open()">Open Dialog</Button>
          <Button size="sm" variant="tertiary" @press="state.toggle()">Toggle</Button>
        </div>
      </div>

      <AlertDialog.Backdrop :is-open="state.isOpen" @update:is-open="state.setOpen">
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="success" />
              <AlertDialog.Heading>Controlled with useOverlayState()</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>The <code>useOverlayState</code> hook provides dedicated methods for common operations. No need to manually create callbacks—just use <code>state.open()</code>, <code>state.close()</code>, or <code>state.toggle()</code>.</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </div>
  </div>
</template>
