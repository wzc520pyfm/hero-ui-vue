<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal>
      <Button variant="secondary">Scroll inside</Button>
      <Modal.Backdrop>
        <Modal.Container scroll="inside">
          <Modal.Dialog class="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Scroll inside</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p v-for="n in 16" :key="n" class="mb-3 text-sm text-muted">
                Paragraph {{ n }}. The body scrolls while the header and footer stay in place.
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button class="w-full" slot="close">Close</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
    <Modal>
      <Button variant="secondary">Scroll outside</Button>
      <Modal.Backdrop>
        <Modal.Container scroll="outside">
          <Modal.Dialog class="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Scroll outside</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p v-for="n in 16" :key="n" class="mb-3 text-sm text-muted">
                Paragraph {{ n }}. The entire modal scrolls within the viewport.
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
</template>
