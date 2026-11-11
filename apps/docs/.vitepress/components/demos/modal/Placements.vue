<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";

const placements = ["auto", "center", "top", "bottom"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ placement }}</Button>
      <Modal.Backdrop>
        <Modal.Container :placement="placement">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Placement: {{ placement }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>This modal is positioned with <code>placement="{{ placement }}"</code>.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button class="w-full" slot="close">Close</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
