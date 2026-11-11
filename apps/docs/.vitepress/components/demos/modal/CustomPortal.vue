<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal } from "@hero-ui-vue/vue";

const portalContainer = ref<HTMLElement | null>(null);
</script>
<template>
  <div class="flex flex-col gap-4">
    <div>
      <p class="text-sm">
        Render modals inside a custom container instead of <code>document.body</code>. Official
        <code>UNSTABLE_portalContainer</code> maps to <code>portalContainer</code>.
      </p>
      <p class="text-sm text-muted">
        Apply <code class="rounded px-1 py-0.5 text-xs">transform: translateZ(0)</code> to the
        container to create a new stacking context.
      </p>
    </div>
    <div
      ref="portalContainer"
      class="relative flex h-[380px] items-center justify-center overflow-hidden rounded bg-muted/20"
      style="transform: translate(0)"
    >
      <Modal v-if="portalContainer">
        <Button>Open Modal</Button>
        <Modal.Backdrop class="h-full" :portal-container="portalContainer">
          <Modal.Container class="h-full max-h-full">
            <Modal.Dialog class="h-full max-h-full sm:max-w-md">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Custom Portal</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p class="text-sm text-muted">
                  This dialog is portaled into the boxed container rather than the document body.
                </p>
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
