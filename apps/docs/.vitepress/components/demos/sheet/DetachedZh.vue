<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";

const placements = ["bottom", "top", "left", "right"] as const;
const labels = { bottom: "底部", left: "左侧", right: "右侧", top: "顶部" } as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="p in placements" :key="p" is-detached :placement="p">
      <Sheet.Trigger>
        <Button variant="secondary">{{ labels[p] }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content :class="p === 'left' || p === 'right' ? 'w-[310px]' : 'mx-auto max-w-[420px]'">
          <Sheet.Dialog :class="p === 'left' || p === 'right' ? 'h-full' : undefined">
            <Sheet.Handle v-if="p === 'bottom'" />
            <Sheet.Body class="flex flex-col gap-4 py-5">
              <Sheet.Heading>悬浮面板：{{ labels[p] }}</Sheet.Heading>
              <p class="text-sm text-muted">面板悬浮于视口边缘内侧，四个角均为圆角。</p>
            </Sheet.Body>
            <Sheet.Handle v-if="p === 'top'" />
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
