<script setup lang="ts">
import { Button, Toast, ToastQueue, type ToastContentValue } from "@hero-ui-vue/vue";

const queue = new ToastQueue();

function showToast() {
  queue.add({
    description: "Draft synced",
    title: "Saved",
    variant: "default",
  });
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Toast.Provider placement="bottom" :queue="queue">
      <template #default="{ toast: toastItem }">
        <Toast
          class="rounded-xl border border-border/80 bg-surface shadow-lg ring-1 ring-black/5 dark:ring-white/10"
          :toast="toastItem"
          :variant="(toastItem.content as ToastContentValue).variant"
        >
          <Toast.Content>
            <div class="flex items-center gap-2.5">
              <Toast.Indicator
                class="text-neutral-600 dark:text-neutral-400"
                :variant="(toastItem.content as ToastContentValue).variant"
              />
              <div class="flex flex-col gap-0.5">
                <Toast.Title
                  v-if="(toastItem.content as ToastContentValue).title"
                  class="text-sm font-medium text-neutral-900 dark:text-neutral-50"
                >
                  {{ (toastItem.content as ToastContentValue).title }}
                </Toast.Title>
                <Toast.Description
                  v-if="(toastItem.content as ToastContentValue).description"
                  class="text-sm text-neutral-600 dark:text-neutral-400"
                >
                  {{ (toastItem.content as ToastContentValue).description }}
                </Toast.Description>
              </div>
            </div>
          </Toast.Content>
        </Toast>
      </template>
    </Toast.Provider>
    <Button size="sm" variant="secondary" @press="showToast">Show toast</Button>
  </div>
</template>
