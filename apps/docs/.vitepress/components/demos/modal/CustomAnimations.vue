<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { ArrowUpFromLineIcon, SparklesIcon } from "../gravity-icons";

const animations = [
  {
    classNames: {
      backdrop: "data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-95 data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:zoom-out-95 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
    },
    description:
      "Physics-based elastic scaling. Simulates a high-damping spring system with fast transient response and prolonged settling time. Ideal for Modals and Popovers.",
    icon: "sparkles",
    name: "Kinematic Scale",
  },
  {
    classNames: {
      backdrop: "data-[entering]:duration-500 data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:slide-in-from-bottom-4 data-[entering]:duration-500 data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:slide-out-to-bottom-2 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
    },
    description:
      "Simulates movement through a medium with fluid resistance. Eliminates mechanical linearity for a natural, grounded feel. Perfect for Bottom Sheets or Toasts.",
    icon: "arrow-up-from-line",
    name: "Fluid Slide",
  },
] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="item in animations" :key="item.name">
      <Button variant="secondary">{{ item.name }}</Button>
      <Modal.Backdrop :class="item.classNames.backdrop">
        <Modal.Container :class="item.classNames.container">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <SparklesIcon v-if="item.icon === 'sparkles'" class="size-5" />
                <ArrowUpFromLineIcon v-else class="size-5" />
              </Modal.Icon>
              <Modal.Heading>{{ item.name }} Animation</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p class="mt-1">{{ item.description }}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="tertiary">Close</Button>
              <Button slot="close">Try Again</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
