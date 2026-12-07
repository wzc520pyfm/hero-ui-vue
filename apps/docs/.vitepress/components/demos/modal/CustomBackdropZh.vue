<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { SparklesIcon } from "../gravity-icons";
</script>
<template>
  <Modal>
    <Button variant="secondary">自定义背景</Button>
    <Modal.Backdrop
      class="bg-linear-to-t from-black/80 via-black/40 to-transparent dark:from-zinc-800/80 dark:via-zinc-800/40"
      variant="blur"
    >
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px]">
          <Modal.Header class="items-center text-center">
            <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
              <SparklesIcon class="size-5" />
            </Modal.Icon>
            <Modal.Heading>高级背景</Modal.Heading>
          </Modal.Header>
          <Modal.Body>
            <p>此背景采用从底部深色过渡到顶部完全透明的精致渐变，并配合柔和的模糊效果。渐变会在浅色与深色模式下自动调整强度，以获得最佳对比度。</p>
          </Modal.Body>
          <Modal.Footer class="flex-col-reverse">
            <Button class="w-full" slot="close">Amazing!</Button>
            <Button class="w-full" slot="close" variant="secondary">关闭</Button>
          </Modal.Footer>
          <Modal.CloseTrigger />
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
