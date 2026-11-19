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
          toast('文件已保存', {
            onClose: () => addToHistory('文件已保存（3 秒后关闭）'),
            timeout: 3000,
          })
        "
      >
        自定义超时（3 秒）
      </Button>
      <Button
        size="sm"
        variant="secondary"
        @press="
          toast.success('活动已创建', {
            onClose: () => addToHistory('活动已创建（默认超时后关闭）'),
          })
        "
      >
        使用 onClose 回调
      </Button>
      <Button
        size="sm"
        variant="secondary"
        @press="
          toast('重要通知', {
            description: '此 Toast 将保持显示直至关闭',
            onClose: () => addToHistory('重要通知（手动关闭）'),
            timeout: 0,
          })
        "
      >
        持久显示 Toast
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
