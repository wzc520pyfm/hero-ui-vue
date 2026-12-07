<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
import { ArrowUpFromLineIcon, SparklesIcon } from "../gravity-icons";

const animations = [
  {
    classNames: {
      backdrop: "data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-95 data-[entering]:duration-400 data-[entering]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:zoom-out-95 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.7,0,0.84,0)]",
    },
    description: "基于物理感的弹性缩放，模拟高阻尼弹簧：瞬态响应快、回落时间长，适合警告框与模态框。",
    icon: "sparkles",
    name: "运动学缩放",
  },
  {
    classNames: {
      backdrop: "data-[entering]:duration-500 data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
      container: "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:slide-in-from-bottom-4 data-[entering]:duration-500 data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:slide-out-to-bottom-2 data-[exiting]:duration-200 data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
    },
    description: "模拟在介质中运动并受流体阻力影响，避免机械式线性，更自然、更贴地，适合底部抽屉或 Toast。",
    icon: "arrow-up-from-line",
    name: "流体滑入",
  },
] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="item in animations" :key="item.name">
      <Button variant="secondary">{{ item.name }}</Button>
      <AlertDialog.Backdrop :class="item.classNames.backdrop">
        <AlertDialog.Container :class="item.classNames.container">
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent">
                <SparklesIcon v-if="item.icon === 'sparkles'" class="size-5" />
                <ArrowUpFromLineIcon v-else class="size-5" />
              </AlertDialog.Icon>
              <AlertDialog.Heading>{{ item.name }} 动画</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p class="mt-1">{{ item.description }}</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">关闭</Button>
              <Button slot="close">再试一次</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  </div>
</template>
