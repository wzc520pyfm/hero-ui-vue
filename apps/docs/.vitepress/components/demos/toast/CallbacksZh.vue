<script setup lang="ts">
import { ref } from "vue";
import { Button, toast } from "@hero-ui-vue/vue";

const closedHistory = ref<Array<{ message: string; time: string }>>([]);

function addToHistory(message: string) {
  const time = new Date().toLocaleTimeString();
  closedHistory.value = [{ message, time }, ...closedHistory.value].slice(0, 5);
}

function clearHistory() {
  closedHistory.value = [];
}
</script>
<template>
  <div class="flex h-full max-w-2xl flex-col items-center justify-center gap-6">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button size="sm" variant="secondary" @press="toast('文件已保存', { onClose: () => addToHistory('文件已保存（3 秒后关闭）'), timeout: 3000 })">自定义超时（3 秒）</Button>
      <Button size="sm" variant="secondary" @press="toast('更改已保存', { onClose: () => addToHistory('更改已保存（10 秒后关闭）'), timeout: 10000 })">自定义超时（10 秒）</Button>
      <Button size="sm" variant="secondary" @press="toast.success('活动已创建', { onClose: () => addToHistory('活动已创建（默认超时后关闭）') })">使用 onClose 回调</Button>
      <Button size="sm" variant="secondary" @press="toast('重要通知', { description: '此 Toast 将保持显示直至关闭', onClose: () => addToHistory('重要通知（手动关闭）'), timeout: 0 })">持久显示 Toast</Button>
    </div>
    <div class="w-full space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-medium">关闭历史</h3>
        <Button v-if="closedHistory.length > 0" class="h-6 text-xs" size="sm" variant="tertiary" @press="clearHistory">清空</Button>
      </div>
      <div class="min-h-[120px] space-y-2 rounded-lg border border-border bg-surface p-4">
        <p v-if="closedHistory.length === 0" class="text-sm text-muted">尚无已关闭的 Toast。请尝试关闭上方的 Toast！</p>
        <div
          v-for="(item, index) in closedHistory"
          :key="`${item.time}-${index}`"
          class="flex animate-in items-start justify-between gap-3 rounded-md border border-border bg-default px-3 py-2 text-sm duration-200 fade-in slide-in-from-top-2"
          :style="{ animationDelay: `${index * 50}ms` }"
        >
          <div class="flex-1">
            <span class="font-medium">{{ item.message }}</span>
            <span class="ms-2 text-xs text-muted">({{ item.time }})</span>
          </div>
          <div class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
            <svg class="size-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
