<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { Globe } from "../../icons";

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
                <Globe class="size-5" />
              </Modal.Icon>
              <Modal.Heading>尺寸： {{ size.charAt(0).toUpperCase() + size.slice(1) }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p v-if="size === 'cover'">
                此模态框使用 <code>cover</code> size variant. It spans the full screen with
                margins, keeping rounded corners and standard padding.
              </p>
              <p v-else-if="size === 'full'">
                此模态框使用 <code>full</code> size variant. It occupies the entire
                viewport without margins, rounded corners, or shadows.
              </p>
              <p v-else>
                此模态框使用 <code>{{ size }}</code> size variant.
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
