<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal, useOverlayState } from "@hero-ui-vue/vue";
import { CircleCheckFill } from "../../icons";

const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With <code>v-model:is-open</code></h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">
        Control the modal with Vue state. Official React <code>isOpen</code> /
        <code>onOpenChange</code> map to <code>v-model:is-open</code> and <code>@open-change</code>.
      </p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <p class="text-xs text-muted">
          Status:
          <span class="font-mono font-medium text-foreground">{{ isOpen ? "open" : "closed" }}</span>
        </p>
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
                <CircleCheckFill class="size-5" />
              </Modal.Icon>
              <Modal.Heading>Controlled with v-model</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>
                This modal is controlled with <code>v-model:is-open</code> on
                <code>Modal.Backdrop</code>. Backdrop can be used without a Root.
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button class="w-full" slot="close">Close</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>

    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With <code>useOverlayState()</code></h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">
        Share one overlay state object across triggers and the dialog.
      </p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <p class="text-xs text-muted">
          Status:
          <span class="font-mono font-medium text-foreground">{{ state.isOpen ? "open" : "closed" }}</span>
        </p>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="state.open()">Open Modal</Button>
          <Button size="sm" variant="tertiary" @press="state.toggle()">Toggle</Button>
        </div>
      </div>
      <Modal :state="state">
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Controlled with useOverlayState()</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>Pass the same <code>state</code> to <code>Modal</code> (or Backdrop) to control it.</p>
              </Modal.Body>
              <Modal.Footer>
                <Button class="w-full" slot="close">Close</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  </div>
</template>
