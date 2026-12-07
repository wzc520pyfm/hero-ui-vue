<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal, useOverlayState } from "@hero-ui-vue/vue";
import { CircleCheckIcon } from "../gravity-icons";

const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With v-model:is-open</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">Control the modal using Vue's <code class="text-foreground">ref</code> + <code class="text-foreground">v-model:is-open</code> (official React <code>useState</code> / <code>isOpen</code> + <code>onOpenChange</code>) for simple state management. Perfect for basic use cases.</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ isOpen ? "open" : "closed" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="isOpen = true">Open Modal</Button>
          <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">Toggle</Button>
        </div>
      </div>

      <Modal.Backdrop v-model:is-open="isOpen">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
                <CircleCheckIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>Controlled with v-model:is-open</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>This modal is controlled by Vue's <code>ref</code>. Pass <code>v-model:is-open</code> on Backdrop (official <code>isOpen</code> and <code>onOpenChange</code>) to manage the modal state externally.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>

    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With useOverlayState()</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">Use the <code class="text-foreground">useOverlayState</code> hook for a cleaner API with convenient methods like <code>open()</code>, <code>close()</code>, and <code>toggle()</code>.</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ state.isOpen ? "open" : "closed" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="state.open()">Open Modal</Button>
          <Button size="sm" variant="tertiary" @press="state.toggle()">Toggle</Button>
        </div>
      </div>

      <Modal.Backdrop :is-open="state.isOpen" @update:is-open="state.setOpen">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-success-soft text-success-soft-foreground">
                <CircleCheckIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>Controlled with useOverlayState()</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>The <code>useOverlayState</code> hook provides dedicated methods for common operations. No need to manually create callbacks—just use <code>state.open()</code>, <code>state.close()</code>, or <code>state.toggle()</code>.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>
  </div>
</template>
