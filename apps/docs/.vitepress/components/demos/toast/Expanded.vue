<script setup lang="ts">
import { Button, Toast, ToastQueue } from "@hero-ui-vue/vue";

const queue = new ToastQueue();

function showThree() {
  queue.add({ title: "Simple message", variant: "default" });
  setTimeout(() => queue.add({ title: "Operation completed", variant: "success" }), 400);
  setTimeout(() => queue.add({ title: "New update available", variant: "accent" }), 800);
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Toast.Provider is-expanded aria-label="Expanded notifications" placement="bottom" :queue="queue" />
    <Button size="sm" variant="secondary" @press="showThree">Show 3 toasts</Button>
  </div>
</template>
