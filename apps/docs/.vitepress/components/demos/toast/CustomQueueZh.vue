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
            description: '您有一条新消息',
            title: '新通知',
            variant: 'default',
          })
        "
      >
        添加通知（最多 2 条）
      </Button>
      <Button
        size="sm"
        variant="danger-soft"
        @press="
          errorQueue.add({
            description: '保存更改失败',
            title: '发生错误',
            variant: 'danger',
          })
        "
      >
        添加错误（最多 3 条）
      </Button>
      <Button
        class="text-success"
        size="sm"
        variant="secondary"
        @press="
          successQueue.add({
            description: `操作 ${Date.now()}`,
            title: '成功！',
            variant: 'success',
          })
        "
      >
        添加成功（最多 1 条）
      </Button>
    </div>
  </div>
</template>
