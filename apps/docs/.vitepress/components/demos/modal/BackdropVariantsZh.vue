<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";

const variants = ["opaque", "blur", "transparent"] as const;
const VARIANT_LABELS: Record<(typeof variants)[number], string> = {
  blur: "模糊",
  opaque: "不透明",
  transparent: "透明",
};
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ VARIANT_LABELS[variant] }}</Button>
      <Modal.Backdrop :variant="variant">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <RocketIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>背景：{{ VARIANT_LABELS[variant] }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p v-if="variant === 'opaque'">不透明背景会完全遮挡背后内容，让用户把注意力集中在模态框上。</p>
              <p v-else-if="variant === 'blur'">模糊背景会柔和地虚化背后内容，同时保留一定的环境上下文。</p>
              <p v-else>透明背景会完整保留背后内容，适合重要性较低的交互场景。</p>
            </Modal.Body>
            <Modal.Footer>
              <Button class="w-full" slot="close">继续</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
