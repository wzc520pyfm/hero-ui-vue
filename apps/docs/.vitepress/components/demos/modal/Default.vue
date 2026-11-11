<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { Globe } from "../../icons";
</script>
<template>
  <Modal>
    <Button variant="secondary">Open Modal</Button>
    <Modal.Backdrop>
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px]">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon class="bg-default text-foreground">
              <Globe class="size-5" />
            </Modal.Icon>
            <Modal.Heading>Welcome to HeroUI</Modal.Heading>
          </Modal.Header>
          <Modal.Body>
            <p>
              A beautiful, fast, and modern Vue UI library for building accessible and
              customizable web applications with ease.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button class="w-full" slot="close">Continue</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
