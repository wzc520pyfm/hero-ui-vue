<script setup lang="ts">
import { Button, Toast, ToastQueue } from "@hero-ui-vue/vue";

const notificationQueue = new ToastQueue({ maxVisibleToasts: 2 });
const errorQueue = new ToastQueue({ maxVisibleToasts: 3 });
const successQueue = new ToastQueue({ maxVisibleToasts: 1 });
</script>
<template>
  <div class="flex h-full max-w-4xl flex-col items-center justify-center gap-4">
    <Toast.Provider placement="bottom" :queue="notificationQueue" />
    <Toast.Provider placement="bottom start" :queue="errorQueue" />
    <Toast.Provider placement="bottom end" :queue="successQueue" />
    <div class="flex flex-wrap justify-center gap-2">
      <Button
        size="sm"
        variant="secondary"
        @press="
          notificationQueue.add({
            description: 'You have a new message',
            title: 'New notification',
            variant: 'default',
          })
        "
      >
        Add notification (max 2)
      </Button>
      <Button
        size="sm"
        variant="danger-soft"
        @press="
          errorQueue.add({
            description: 'Failed to save changes',
            title: 'Error occurred',
            variant: 'danger',
          })
        "
      >
        Add error (max 3)
      </Button>
      <Button
        class="text-success-soft-foreground"
        size="sm"
        variant="secondary"
        @press="
          successQueue.add({
            description: `Operation ${Date.now()}`,
            title: 'Success!',
            variant: 'success',
          })
        "
      >
        Add success (max 1)
      </Button>
    </div>
  </div>
</template>
