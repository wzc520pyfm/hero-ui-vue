<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { Person } from "../../icons";

function showDefault() {
  const id = toast("You have been invited to join a team", {
    actionProps: {
      children: "Dismiss",
      onPress: () => toast.close(id),
      variant: "tertiary",
    },
    description: "Bob sent you an invitation to join HeroUI team",
    indicator: h(Person),
    variant: "default",
  });
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button size="sm" variant="tertiary" @press="showDefault">Default toast</Button>
      <Button
        size="sm"
        variant="secondary"
        @press="toast.info('You have 2 credits left', { description: 'Get a paid plan for more credits' })"
      >
        Accent toast
      </Button>
      <Button
        class="text-success-soft-foreground"
        size="sm"
        variant="tertiary"
        @press="toast.success('You have upgraded your plan')"
      >
        Success toast
      </Button>
      <Button size="sm" variant="secondary" @press="toast.warning('Please check your settings')">
        Warning toast
      </Button>
      <Button size="sm" variant="secondary" @press="toast.danger('Something went wrong')">
        Danger toast
      </Button>
    </div>
  </div>
</template>
