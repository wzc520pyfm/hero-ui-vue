<script setup lang="ts">
import { Button, toast } from "@hero-ui-vue/vue";

const uploadFile = () =>
  new Promise<{ filename: string; size: number }>((resolve) => {
    setTimeout(() => resolve({ filename: "document.pdf", size: 1024 }), 2000);
  });

const createEvent = () =>
  new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("网络错误，请重试。")), 2000);
  });

const saveData = () =>
  new Promise<{ count: number }>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) resolve({ count: 42 });
      else reject(new Error("保存数据失败"));
    }, 2000);
  });
</script>
<template>
  <div class="flex h-full max-w-2xl flex-col items-center justify-center gap-8">
    <div class="w-full space-y-3">
      <div class="text-center">
        <h3 class="text-sm font-medium">使用 toast.promise()</h3>
        <p class="text-xs text-muted">自动处理加载、成功和错误状态</p>
      </div>
      <div class="flex w-full flex-wrap items-center justify-center gap-4">
        <Button
          size="sm"
          variant="secondary"
          @press="
            toast.promise(uploadFile(), {
              error: '上传文件失败',
              loading: '正在上传文件…',
              success: (data) => `文件 ${data.filename} 已上传（${data.size}KB）`,
            })
          "
        >
          上传文件
        </Button>
        <Button
          size="sm"
          variant="secondary"
          @press="
            toast.promise(createEvent(), {
              error: (err) => err.message,
              loading: '正在创建活动…',
              success: '活动已创建',
            })
          "
        >
          创建活动（错误）
        </Button>
        <Button
          size="sm"
          variant="secondary"
          @press="
            toast.promise(saveData(), {
              error: (err) => err.message,
              loading: '正在保存更改…',
              success: (data) => `已保存 ${data.count} 项`,
            })
          "
        >
          Save data
        </Button>
      </div>
    </div>
  </div>
</template>
