<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { CircleInfoIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex max-w-sm flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">isDismissable</h3>
      <p class="text-sm text-muted">控制是否允许通过点击遮罩关闭模态框。默认为 <code>true</code>。设为 <code>false</code> 时需通过明确操作关闭。</p>
      <Modal>
        <Button variant="secondary">打开模态框</Button>
        <Modal.Backdrop :is-dismissable="false">
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon class="bg-default text-foreground">
                  <CircleInfoIcon class="size-5" />
                </Modal.Icon>
                <Modal.Heading>isDismissable = false</Modal.Heading>
                <p class="text-sm leading-5 text-muted">点击遮罩不会关闭此模态框</p>
              </Modal.Header>
              <Modal.Body>
                <p>尝试点击遮罩区域——模态框不会关闭，必须使用关闭按钮或按 ESC 键关闭。</p>
              </Modal.Body>
              <Modal.Footer>
                <Button class="w-full" slot="close">关闭</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">isKeyboardDismissDisabled</h3>
      <p class="text-sm text-muted">控制是否允许通过 ESC 关闭模态框。设为 <code>true</code> 时将禁用 ESC，用户须通过明确操作关闭。</p>
      <Modal>
        <Button variant="secondary">打开模态框</Button>
        <Modal.Backdrop is-keyboard-dismiss-disabled>
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon class="bg-default text-foreground">
                  <CircleInfoIcon class="size-5" />
                </Modal.Icon>
                <Modal.Heading>isKeyboardDismissDisabled = true</Modal.Heading>
                <p class="text-sm leading-5 text-muted">已禁用 ESC 键</p>
              </Modal.Header>
              <Modal.Body>
                <p>按 ESC 无反应。必须使用关闭按钮或点击遮罩才能关闭此模态框。</p>
              </Modal.Body>
              <Modal.Footer>
                <Button class="w-full" slot="close">关闭</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  </div>
</template>
