<script setup lang="ts">
import { ref } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";

const closedHistory = ref<Array<{ message: string; time: string }>>([]);

function addToHistory(message: string) {
  const time = new Date().toLocaleTimeString();
  closedHistory.value = [{ message, time }, ...closedHistory.value].slice(0, 5);
}
</script>
<template>
  <div class="flex h-full max-w-2xl flex-col items-center justify-center gap-6">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button
        size="sm"
        variant="secondary"
        @press="
          toast('File saved', {
            onClose: () => addToHistory('File saved (closed after 3 seconds)'),
            timeout: 3000,
          })
        "
      >
        Custom timeout (3s)
      </Button>
      <Button
        size="sm"
        variant="secondary"
        @press="
          toast.success('Event created', {
            onClose: () => addToHistory('Event created (closed after default timeout)'),
          })
        "
      >
        With onClose callback
      </Button>
      <Button
        size="sm"
        variant="secondary"
        @press="
          toast('Important notification', {
            description: 'This toast will stay until dismissed',
            onClose: () => addToHistory('Important notification (manually closed)'),
            timeout: 0,
          })
        "
      >
        Persistent toast
      </Button>
    </div>
    <div class="w-full space-y-2">
      <h3 class="text-sm font-medium">Closed history</h3>
      <ul v-if="closedHistory.length" class="space-y-1 text-sm text-muted">
        <li v-for="(item, index) in closedHistory" :key="index">
          <span class="font-mono text-xs">{{ item.time }}</span> — {{ item.message }}
        </li>
      </ul>
      <p v-else class="text-sm text-muted">Dismiss a toast to see its onClose callback here.</p>
    </div>
  </div>
</template>
