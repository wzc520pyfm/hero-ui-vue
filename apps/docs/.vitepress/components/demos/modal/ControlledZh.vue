<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal, useOverlayState } from "@hero-ui-vue/vue";
import { CircleCheckIcon } from "../gravity-icons";

const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">配合 v-model:is-open</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">使用 Vue 的 <code class="text-foreground">ref</code> + <code class="text-foreground">v-model:is-open</code>（对应官方 React <code>useState</code> / <code>isOpen</code> + <code>onOpenChange</code>）管理模态框开关，适合简单场景。</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">状态： <span class="font-mono font-medium text-foreground">{{ isOpen ? "打开" : "关闭" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="isOpen = true">打开模态框</Button>
          <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">切换</Button>
        </div>
      </div>

      <Modal.Backdrop v-model:is-open="isOpen">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
                <CircleCheckIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>由 v-model:is-open 控制</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>该模态框由 Vue 的 <code>ref</code> 控制。将 <code>v-model:is-open</code>（官方 <code>isOpen</code> 与 <code>onOpenChange</code>）传入 Backdrop 即可在外部管理状态。</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">取消</Button>
              <Button slot="close">确认</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>

    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">配合 useOverlayState()</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">使用 <code class="text-foreground">useOverlayState</code> 获得更简洁的 API，内置 <code>open()</code>、<code>close()</code>、<code>toggle()</code> 等方法。</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">状态： <span class="font-mono font-medium text-foreground">{{ state.isOpen ? "打开" : "关闭" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="state.open()">打开模态框</Button>
          <Button size="sm" variant="tertiary" @press="state.toggle()">切换</Button>
        </div>
      </div>

      <Modal.Backdrop :is-open="state.isOpen" @update:is-open="state.setOpen">
        <Modal.Container>
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-success-soft text-success-soft-foreground">
                <CircleCheckIcon class="size-5" />
              </Modal.Icon>
              <Modal.Heading>由 useOverlayState() 控制</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p><code>useOverlayState</code> 为常见操作提供专用方法，无需手写回调，直接使用 <code>state.open()</code>、<code>state.close()</code> 或 <code>state.toggle()</code> 即可。</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">取消</Button>
              <Button slot="close">确认</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>
  </div>
</template>
