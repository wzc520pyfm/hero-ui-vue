<script setup lang="ts">
import { Button, toast } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button size="sm" variant="secondary" @press="toast('简单消息')">默认</Button>
      <Button size="sm" variant="secondary" @press="toast.success('操作已完成')">成功</Button>
      <Button size="sm" variant="secondary" @press="toast.info('有新更新可用')">信息</Button>
      <Button size="sm" variant="secondary" @press="toast.warning('请检查您的设置')">警告</Button>
      <Button size="sm" variant="secondary" @press="toast.danger('出了点问题')">错误</Button>
    </div>
  </div>
</template>
