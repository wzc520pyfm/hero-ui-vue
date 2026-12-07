<script setup lang="ts">
import { h } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";
import { HardDriveIcon, PersonsIcon } from "../gravity-icons";

function showDefault() {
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

function showAccent() {
  const id = toast.info("You have 2 credits left", {
    actionProps: { children: "Upgrade", onPress: () => toast.close(id) },
    description: "Get a paid plan for more credits",
  });
}

function showSuccess() {
  const id = toast.success("You have upgraded your plan", {
    actionProps: {
      children: "Billing",
      class: "bg-success text-success-foreground",
      onPress: () => toast.close(id),
    },
    description: "You can continue using HeroUI Chat",
  });
}

function showWarning() {
  const id = toast.warning("You have no credits left", {
    actionProps: {
      children: "Upgrade",
      class: "bg-warning text-warning-foreground",
      onPress: () => toast.close(id),
    },
    description: "Upgrade to a paid plan to continue",
  });
}

function showDanger() {
  const id = toast.danger("Storage is full", {
    actionProps: { children: "Remove", onPress: () => toast.close(id), variant: "danger" },
    description:
      "Remove files to release space. Adding more text to demonstrate longer content display",
    indicator: h(HardDriveIcon),
  });
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button size="sm" variant="tertiary" @press="showDefault">Default toast</Button>
      <Button size="sm" variant="secondary" @press="showAccent">Accent toast</Button>
      <Button class="text-success-soft-foreground" size="sm" variant="tertiary" @press="showSuccess">Success toast</Button>
      <Button class="text-warning-soft-foreground" size="sm" variant="tertiary" @press="showWarning">Warning toast</Button>
      <Button size="sm" variant="danger-soft" @press="showDanger">Danger toast</Button>
    </div>
  </div>
</template>
