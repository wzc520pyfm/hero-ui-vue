<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { CircleCheckFill, CircleInfo } from "../../icons";
</script>
<template>
  <div class="flex max-w-2xl flex-col gap-8">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using slot="close"</h3>
      <p class="text-sm text-muted">
        Add <code>slot="close"</code> to any Button inside the modal. When pressed, it closes the modal.
      </p>
      <Modal>
        <Button variant="secondary">Open Modal</Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.Header>
                <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
                  <CircleInfo class="size-5" />
                </Modal.Icon>
                <Modal.Heading>Using slot="close"</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>Both buttons below have <code>slot="close"</code> and close the modal automatically.</p>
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
      <p class="text-sm text-muted">
        Official Dialog render props become Vue scoped slot props <code>{ close }</code>. This lets
        you run custom logic before closing.
      </p>
      <Modal>
        <Button variant="secondary">Open Modal</Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog v-slot="{ close }" class="sm:max-w-[360px]">
              <Modal.Header>
                <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
                  <CircleCheckFill class="size-5" />
                </Modal.Icon>
                <Modal.Heading>Using close()</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>The footer button calls the <code>close</code> function from the Dialog slot props.</p>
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
