<script setup lang="ts">
import { Button, Modal } from "@hero-ui-vue/vue";
import { ArrowUpFromLineIcon, SparklesIcon } from "../gravity-icons";

const animations = [
  {
    classNames: {
      backdrop: "data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-95 data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:zoom-out-95 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
    },
    description:
      "基于物理的弹性缩放，模拟高阻尼弹簧系统：快速瞬态响应与较长 settling 时间。适用于模态框与弹出层。",
    icon: "sparkles",
    name: "运动缩放",
  },
  {
    classNames: {
      backdrop: "data-[entering]:duration-500 data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:slide-in-from-bottom-4 data-[entering]:duration-500 data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:slide-out-to-bottom-2 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
    },
    description:
      "模拟流体阻力中的运动，摆脱机械式线性动画，呈现更自然、沉稳的质感。适用于底部抽屉或 Toast。",
    icon: "arrow-up-from-line",
    name: "流体滑入",
  },
] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Modal v-for="item in animations" :key="item.name">
      <Button variant="secondary">{{ item.name }}</Button>
      <Modal.Backdrop :class="item.classNames.backdrop">
        <Modal.Container :class="item.classNames.container">
          <Modal.Dialog class="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon class="bg-default text-foreground">
                <SparklesIcon v-if="item.icon === 'sparkles'" class="size-5" />
                <ArrowUpFromLineIcon v-else class="size-5" />
              </Modal.Icon>
              <Modal.Heading>{{ item.name }} 动画</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p class="mt-1">{{ item.description }}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="tertiary">关闭</Button>
              <Button slot="close">再试一次</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  </div>
</template>
