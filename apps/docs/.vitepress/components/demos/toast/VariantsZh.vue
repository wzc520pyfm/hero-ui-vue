<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { HardDriveIcon, PersonsIcon } from "../gravity-icons";

function showDefault() {
  const id = toast("您已被邀请加入团队", {
    actionProps: {
      children: "忽略",
      onPress: () => toast.close(id),
      variant: "tertiary",
    },
    description: "Bob 邀请您加入 HeroUI 团队",
    indicator: h(PersonsIcon),
    variant: "default",
  });
}

function showAccent() {
  const id = toast.info("您还剩 2 个积分", {
    actionProps: { children: "升级", onPress: () => toast.close(id) },
    description: "升级付费方案以获取更多积分",
  });
}

function showSuccess() {
  const id = toast.success("您已升级方案", {
    actionProps: {
      children: "账单",
      class: "bg-success text-success-foreground",
      onPress: () => toast.close(id),
    },
    description: "您可以继续使用 HeroUI Chat",
  });
}

function showWarning() {
  const id = toast.warning("您的积分已用完", {
    actionProps: {
      children: "升级",
      class: "bg-warning text-warning-foreground",
      onPress: () => toast.close(id),
    },
    description: "升级付费方案以继续使用",
  });
}

function showDanger() {
  const id = toast.danger("存储空间已满", {
    actionProps: { children: "删除", onPress: () => toast.close(id), variant: "danger" },
    description: "删除文件以释放空间。此处增加更多文字以演示较长内容的显示效果",
    indicator: h(HardDriveIcon),
  });
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button size="sm" variant="tertiary" @press="showDefault">默认 Toast</Button>
      <Button size="sm" variant="secondary" @press="showAccent">强调 Toast</Button>
      <Button class="text-success" size="sm" variant="tertiary" @press="showSuccess">成功 Toast</Button>
      <Button class="text-warning" size="sm" variant="tertiary" @press="showWarning">警告 Toast</Button>
      <Button size="sm" variant="danger-soft" @press="showDanger">危险 Toast</Button>
    </div>
  </div>
</template>
