<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">打开面板</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="mx-auto max-w-lg">
        <Sheet.Dialog class="rounded-t-3xl border border-border">
          <Sheet.Handle />
          <Sheet.CloseTrigger aria-label="关闭面板" />
          <Sheet.Header class="text-center">
            <Sheet.Heading>详情</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body class="px-6 pb-6">面板内容</Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
