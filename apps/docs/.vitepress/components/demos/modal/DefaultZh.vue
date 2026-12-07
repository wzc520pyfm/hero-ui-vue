<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";
</script>
<template>
  <Modal>
    <Button variant="secondary">打开模态框</Button>
    <Modal.Backdrop>
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px]">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon class="bg-default text-foreground">
              <RocketIcon class="size-5" />
            </Modal.Icon>
            <Modal.Heading>欢迎使用 HeroUI</Modal.Heading>
          </Modal.Header>
          <Modal.Body>
            <p>一套美观、快速、现代的 React UI 库，可轻松构建无障碍且高度可定制的 Web 应用。</p>
          </Modal.Body>
          <Modal.Footer>
            <Button class="w-full" slot="close">继续</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
