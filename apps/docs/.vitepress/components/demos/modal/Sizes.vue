<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";

const sizes = ["xs", "sm", "md", "lg", "cover", "full"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="size in sizes" :key="size">
      <Button variant="secondary">{{ size.charAt(0).toUpperCase() + size.slice(1) }}</Button>
      <Modal.Backdrop>
        <Modal.Container :size="size">
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <RocketIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>Size: {{ size.charAt(0).toUpperCase() + size.slice(1) }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p v-if="size === 'cover'">This modal uses the <code>cover</code> size variant. It spans the full screen with margins: 16px on mobile and 40px on desktop. Maintains rounded corners and standard padding. Perfect for cover-style content that needs maximum width while preserving modal aesthetics.</p>
              <p v-else-if="size === 'full'">This modal uses the <code>full</code> size variant. It occupies the entire viewport without any margins, rounded corners, or shadows, creating a true fullscreen experience. Ideal for immersive content or full-page interactions.</p>
              <p v-else>This modal uses the <code>{{ size }}</code> size variant. On mobile devices, all sizes adapt to near full-width for optimal viewing. On desktop, each size provides a different maximum width to suit various content needs.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
