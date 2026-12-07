<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";

const variants = ["opaque", "blur", "transparent"] as const;
const labels = { blur: "模糊", opaque: "不透明", transparent: "透明" } as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="v in variants" :key="v">
      <Sheet.Trigger>
        <Button variant="secondary">{{ labels[v] }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop :variant="v">
        <Sheet.Content class="mx-auto max-h-[95vh] max-w-[420px]">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger aria-label="关闭面板" />
            <Sheet.Header>
              <Sheet.Heading>背景：{{ labels[v] }}</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-muted">此面板使用 <code class="text-foreground">{{ v }}</code> 背景变体。</p>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close>
                <Button class="w-full">关闭</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
