<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";

const placements = ["auto", "top", "center", "bottom"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ placement.charAt(0).toUpperCase() + placement.slice(1) }}</Button>
      <Modal.Backdrop>
        <Modal.Container :placement="placement">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <RocketIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>Placement: {{ placement.charAt(0).toUpperCase() + placement.slice(1) }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>This modal uses the <code>{{ placement }}</code> placement option. Try different placements to see how the modal positions itself on the screen.</p>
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
