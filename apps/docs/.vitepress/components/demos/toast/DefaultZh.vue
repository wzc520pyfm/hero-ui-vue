<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { PersonsIcon } from "../gravity-icons";

function show() {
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
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Button size="sm" variant="secondary" @press="show">显示 Toast</Button>
  </div>
</template>
