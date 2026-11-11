<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
</script>
<template>
  <Modal>
    <Button variant="secondary">Animated modal</Button>
    <Modal.Backdrop class="data-[entering]:animate-in data-[exiting]:animate-out">
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px] transition duration-300 data-[entering]:scale-95 data-[exiting]:scale-95">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Heading>Custom Animations</Modal.Heading>
          </Modal.Header>
          <Modal.Body>
            <p>
              Hook into official <code>data-entering</code> and <code>data-exiting</code> attributes
              to customize the open and close animation with Tailwind or CSS.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button class="w-full" slot="close">Close</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
