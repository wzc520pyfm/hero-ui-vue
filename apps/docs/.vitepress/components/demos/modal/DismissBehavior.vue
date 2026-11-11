<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { CircleInfo } from "../../icons";
</script>
<template>
  <div class="flex max-w-sm flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">isDismissable</h3>
      <p class="text-sm text-muted">
        Controls whether the modal can be dismissed by clicking the overlay backdrop. Defaults to
        <code>true</code>. Set to <code>false</code> to require an explicit close action.
      </p>
      <Modal>
        <Button variant="secondary">Open Modal</Button>
        <Modal.Backdrop :is-dismissable="false">
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon class="bg-default text-foreground">
                  <CircleInfo class="size-5" />
                </Modal.Icon>
                <Modal.Heading>isDismissable = false</Modal.Heading>
                <p class="text-sm leading-5 text-muted">Clicking the backdrop won't close this modal</p>
              </Modal.Header>
              <Modal.Body>
                <p>
                  Try clicking outside this modal on the overlay — it won't close. You must use the
                  close button or press Escape to dismiss it.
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

    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">isKeyboardDismissDisabled</h3>
      <p class="text-sm text-muted">
        When set to <code>true</code>, the Escape key is disabled and users must use an explicit
        close action.
      </p>
      <Modal>
        <Button variant="secondary">Open Modal</Button>
        <Modal.Backdrop :is-keyboard-dismiss-disabled="true">
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>isKeyboardDismissDisabled = true</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>Pressing Escape will not close this modal. Use the close button or the backdrop.</p>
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
