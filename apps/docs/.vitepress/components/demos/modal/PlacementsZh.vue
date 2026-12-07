<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";

const placements = ["auto", "top", "center", "bottom"] as const;
const PLACEMENT_LABELS: Record<(typeof placements)[number], string> = {
  auto: "自动",
  bottom: "底部",
  center: "居中",
  top: "顶部",
};
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ PLACEMENT_LABELS[placement] }}</Button>
      <Modal.Backdrop>
        <Modal.Container :placement="placement">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <RocketIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>{{ placement === "auto" ? "自动定位" : `${PLACEMENT_LABELS[placement]}位置` }}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p v-if="placement === 'auto'">在移动端默认靠近底部，在桌面端居中，以获得更合适的阅读与操作体验。</p>
              <p v-else>模态框将锚定在视口的「{{ PLACEMENT_LABELS[placement] }}」区域。可尝试不同 placement 查看屏幕上的定位效果。</p>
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
