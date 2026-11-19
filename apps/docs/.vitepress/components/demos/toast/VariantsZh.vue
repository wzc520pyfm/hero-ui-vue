<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { Person } from "../../icons";

function showDefault() {
  const id = toast("您已被邀请加入团队", {
    actionProps: {
      children: "忽略",
      onPress: () => toast.close(id),
      variant: "tertiary",
    },
    description: "Bob 邀请您加入 HeroUI 团队",
    indicator: h(Person),
    variant: "default",
  });
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button size="sm" variant="tertiary" @press="showDefault">默认 Toast</Button>
      <Button
        size="sm"
        variant="secondary"
        @press="toast.info('您还剩 2 个积分', { description: '升级付费方案以获取更多积分' })"
      >
        强调 Toast
      </Button>
      <Button
        class="text-success"
        size="sm"
        variant="tertiary"
        @press="toast.success('您已升级方案')"
      >
        成功 Toast
      </Button>
      <Button size="sm" variant="secondary" @press="toast.warning('Please check your settings')">
        警告 Toast
      </Button>
      <Button size="sm" variant="secondary" @press="toast.danger('Something went wrong')">
        危险 Toast
      </Button>
    </div>
  </div>
</template>
