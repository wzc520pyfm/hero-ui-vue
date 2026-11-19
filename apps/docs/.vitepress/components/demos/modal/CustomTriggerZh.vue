<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { FloppyDisk } from "../../icons";
</script>
<template>
  <Modal>
    <Modal.Trigger class="group flex items-center gap-3 rounded-2xl bg-surface p-4 shadow-xs select-none hover:bg-surface-secondary">
      <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-foreground">
        <FloppyDisk class="size-6" />
      </div>
      <div class="flex flex-1 flex-col gap-0.5">
        <p class="text-sm font-semibold">设置</p>
        <p class="text-xs text-muted">管理你的偏好设置</p>
      </div>
    </Modal.Trigger>
    <Modal.Backdrop>
      <Modal.Container>
        <Modal.Dialog class="sm:max-w-[360px]">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
              <FloppyDisk class="size-5" />
            </Modal.Icon>
            <Modal.Heading>设置</Modal.Heading>
          </Modal.Header>
          <Modal.Body>
            <p>
              使用 <code>Modal.Trigger</code> 可在标准按钮之外创建自定义触发器。此示例展示带图标与说明文字的卡片式触发器。
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button slot="close" variant="secondary">取消</Button>
            <Button slot="close">保存</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
