<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
</script>
<template>
  <Modal>
    <Button variant="secondary">Custom backdrop</Button>
    <Modal.Backdrop class="bg-accent/40">
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px]">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Heading>Custom Backdrop</Modal.Heading>
          </Modal.Header>
          <Modal.Body>
            <p>Pass extra classes to <code>Modal.Backdrop</code> to restyle the overlay.</p>
          </Modal.Body>
          <Modal.Footer>
            <Button class="w-full" slot="close">Close</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
