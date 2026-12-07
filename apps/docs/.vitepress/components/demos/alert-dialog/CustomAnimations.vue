<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
import { ArrowUpFromLineIcon, SparklesIcon } from "../gravity-icons";

const animations = [
  {
    classNames: {
      backdrop: "data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-95 data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:zoom-out-95 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
    },
    description:
      "Physics-based elastic scaling. Simulates a high-damping spring system with fast transient response and prolonged settling time. Ideal for Alert Dialogs and Modals.",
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
    <AlertDialog v-for="item in animations" :key="item.name">
      <Button variant="secondary">{{ item.name }}</Button>
      <AlertDialog.Backdrop :class="item.classNames.backdrop">
        <AlertDialog.Container :class="item.classNames.container">
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent">
                <SparklesIcon v-if="item.icon === 'sparkles'" class="size-5" />
                <ArrowUpFromLineIcon v-else class="size-5" />
              </AlertDialog.Icon>
              <AlertDialog.Heading>{{ item.name }} Animation</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p class="mt-1">{{ item.description }}</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Close</Button>
              <Button slot="close">Try Again</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  </div>
</template>
