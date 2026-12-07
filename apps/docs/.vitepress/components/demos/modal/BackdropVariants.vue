<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";

const variants = ["opaque", "blur", "transparent"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ variant.charAt(0).toUpperCase() + variant.slice(1) }}</Button>
      <Modal.Backdrop :variant="variant">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <RocketIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>Backdrop: {{ variant.charAt(0).toUpperCase() + variant.slice(1) }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>This modal uses the <code>{{ variant }}</code> backdrop variant. Compare the different visual effects: opaque provides full opacity, blur adds a backdrop filter, and transparent removes the background.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button class="w-full" slot="close">Continue</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
