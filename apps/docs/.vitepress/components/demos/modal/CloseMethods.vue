<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { CircleCheckIcon, CircleInfoIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex max-w-2xl flex-col gap-8">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using slot="close"</h3>
      <p class="text-sm text-muted">The simplest way to close a modal. Add <code>slot="close"</code> to any Button component within the modal. When clicked, it will automatically close the modal.</p>
      <Modal>
        <Button variant="secondary">Open Modal</Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.Header>
                <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
                  <CircleInfoIcon class="size-5" />
                </Modal.Icon>
                <Modal.Heading>Using slot="close"</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>Click either button below - both have <code>slot="close"</code> and will close the modal automatically.</p>
              </Modal.Body>
              <Modal.Footer>
                <Button slot="close" variant="secondary">Cancel</Button>
                <Button slot="close">Confirm</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using Dialog slot props</h3>
      <p class="text-sm text-muted">Access the <code>close</code> method from the Dialog's scoped slot props (official Dialog render props). This gives you full control over when and how to close the modal, allowing you to add custom logic before closing.</p>
      <Modal>
        <Button variant="secondary">Open Modal</Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog v-slot="{ close }" class="sm:max-w-[360px]">
              <Modal.Header>
                <Modal.Icon class="bg-success-soft text-success-soft-foreground">
                  <CircleCheckIcon class="size-5" />
                </Modal.Icon>
                <Modal.Heading>Using Dialog slot props</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>The buttons below use the <code>close</code> method from slot props. You can add validation or other logic before calling <code>close()</code>.</p>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" @press="close">Cancel</Button>
                <Button @press="close">Confirm</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  </div>
</template>
