<script setup lang="ts">
import { Button, Toast, ToastQueue, type ToastContentValue } from "@hero-ui-vue/vue";

const customQueue = new ToastQueue();

function add() {
  customQueue.add({
    description: "This uses a custom render function",
    title: "Custom layout toast",
    variant: "default",
  });
}
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Toast.Provider placement="bottom" :queue="customQueue">
      <template #default="{ toast: toastItem }">
        <Toast
          class="rounded-xl border border-border"
          :toast="toastItem"
          :variant="(toastItem.content as ToastContentValue).variant"
        >
          <Toast.Content>
            <div class="flex items-center gap-2">
              <Toast.Indicator
                class="text-accent-soft-foreground"
                :variant="(toastItem.content as ToastContentValue).variant"
              />
              <div class="flex flex-col pe-6">
                <Toast.Title
                  v-if="(toastItem.content as ToastContentValue).title"
                  class="text-accent-soft-foreground"
                >
                  {{ (toastItem.content as ToastContentValue).title }}
                </Toast.Title>
                <Toast.Description v-if="(toastItem.content as ToastContentValue).description">
                  {{ (toastItem.content as ToastContentValue).description }}
                </Toast.Description>
              </div>
            </div>
          </Toast.Content>
          <Toast.CloseButton class="absolute end-2 top-1/2 -translate-y-1/2 border-none bg-transparent opacity-100 [&>svg]:size-4" />
        </Toast>
      </template>
    </Toast.Provider>
    <Button size="sm" variant="secondary" @press="add">Custom toast</Button>
  </div>
</template>
