<script setup lang="ts">
import { ref } from "vue";
import { Button, Sheet } from "@hero-ui-vue/vue";

const isOpen = ref(false);
</script>
<template>
  <div class="flex flex-col items-start gap-4">
    <div class="flex items-center gap-3">
      <Button size="sm" variant="secondary" @press="isOpen = true">打开面板</Button>
      <Button size="sm" variant="secondary" @press="isOpen = !isOpen">切换</Button>
      <p class="text-xs text-muted">状态： <span class="font-mono font-medium text-foreground">{{ isOpen ? "已打开" : "已关闭" }}</span></p>
    </div>

    <Sheet v-model:is-open="isOpen">
      <Sheet.Backdrop>
        <Sheet.Content class="mx-auto max-w-[420px]">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger aria-label="关闭面板" />
            <Sheet.Header>
              <Sheet.Heading>受控面板</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-muted">通过 <code>v-model:is-open</code>（官方 <code>isOpen</code> 和 <code>onOpenChange</code>）属性控制面板，由父组件在外部管理状态。</p>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close>
                <Button>关闭</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
