<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { CircleCheckIcon, CircleInfoIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex max-w-2xl flex-col gap-8">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">使用 slot="close"</h3>
      <p class="text-sm text-muted">关闭模态框的最简方式：为模态框内任意 Button 添加 <code>slot="close"</code>，点击即可自动关闭。</p>
      <Modal>
        <Button variant="secondary">打开模态框</Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog class="sm:max-w-[360px]">
              <Modal.Header>
                <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
                  <CircleInfoIcon class="size-5" />
                </Modal.Icon>
                <Modal.Heading>使用 slot="close"</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>点击下方任一按钮——它们都带有 <code>slot="close"</code>，会自动关闭模态框。</p>
              </Modal.Body>
              <Modal.Footer>
                <Button slot="close" variant="secondary">取消</Button>
                <Button slot="close">确认</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">使用 Dialog 插槽属性</h3>
      <p class="text-sm text-muted">通过 Dialog 的作用域插槽访问 <code>close</code> 方法（对应官方 Dialog 渲染属性），可完全控制关闭时机与方式，并在关闭前加入自定义逻辑。</p>
      <Modal>
        <Button variant="secondary">打开模态框</Button>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog v-slot="{ close }" class="sm:max-w-[360px]">
              <Modal.Header>
                <Modal.Icon class="bg-success-soft text-success-soft-foreground">
                  <CircleCheckIcon class="size-5" />
                </Modal.Icon>
                <Modal.Heading>使用 Dialog 插槽属性</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>下方按钮使用插槽属性中的 <code>close</code> 方法。可在调用 <code>close()</code> 前加入校验或其他逻辑。</p>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" @press="close">取消</Button>
                <Button @press="close">确认</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  </div>
</template>
