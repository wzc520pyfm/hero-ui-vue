<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
</script>
<template>
  <Modal>
    <Button variant="secondary">Custom styles</Button>
    <Modal.Backdrop class="bg-black/60">
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px] rounded-3xl border border-accent/30 shadow-xl">
          <Modal.CloseTrigger />
          <Modal.Header class="px-6 pt-6">
            <Modal.Heading class="text-xl">Custom styles</Modal.Heading>
          </Modal.Header>
          <Modal.Body class="px-6">
            <p>Pass Tailwind classes to any part. Prefer <code>class</code> over official <code>className</code>.</p>
          </Modal.Body>
          <Modal.Footer class="px-6 pb-6">
            <Button class="w-full" slot="close">Close</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
