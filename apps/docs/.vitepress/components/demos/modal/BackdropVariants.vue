<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";

const variants = ["opaque", "blur", "transparent"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ variant }}</Button>
      <Modal.Backdrop :variant="variant">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Backdrop: {{ variant }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>This modal uses the <code>{{ variant }}</code> backdrop variant.</p>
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
