<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { PersonsIcon } from "../gravity-icons";

function show() {
  const id = toast("You have been invited to join a team", {
    actionProps: {
      children: "Dismiss",
      onPress: () => toast.close(id),
      variant: "tertiary",
    },
    description: "Bob sent you an invitation to join HeroUI team",
    indicator: h(PersonsIcon),
    variant: "default",
  });
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Button size="sm" variant="secondary" @press="show">Show toast</Button>
  </div>
</template>
