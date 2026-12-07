<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal, Radio, RadioGroup } from "@hero-ui-vue/vue";

const scroll = ref<"inside" | "outside">("inside");
</script>
<template>
  <div class="flex flex-col gap-4">
    <RadioGroup v-model="scroll" orientation="horizontal">
      <Radio value="inside">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>Inside</Radio.Content>
      </Radio>
      <Radio value="outside">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>Outside</Radio.Content>
      </Radio>
    </RadioGroup>

    <Modal>
      <Button variant="secondary">Open Modal ({{ scroll.charAt(0).toUpperCase() + scroll.slice(1) }})</Button>
      <Modal.Backdrop>
        <Modal.Container :scroll="scroll">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.Header>
              <Modal.Heading>Scroll: {{ scroll.charAt(0).toUpperCase() + scroll.slice(1) }}</Modal.Heading>
              <p class="text-sm leading-5 text-muted">Compare scroll behaviors - inside keeps content scrollable within the modal, outside allows page scrolling</p>
            </Modal.Header>
            <Modal.Body>
              <p v-for="i in 30" :key="i" class="mb-3">Paragraph {{ i }}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </Modal.Footer>
            <Modal.CloseTrigger />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
