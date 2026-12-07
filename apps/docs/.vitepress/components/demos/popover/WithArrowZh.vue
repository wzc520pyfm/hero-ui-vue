<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
import { EllipsisIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex items-center gap-4">
    <Popover>
      <Button variant="secondary">带箭头</Button>
      <Popover.Content class="max-w-64">
        <Popover.Dialog>
          <Popover.Arrow />
          <Popover.Heading>带箭头的弹出层</Popover.Heading>
          <p class="mt-2 text-sm text-muted">箭头指向触发弹出层的元素。</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>

    <Popover>
      <Button is-icon-only aria-label="更多选项" variant="tertiary">
        <EllipsisIcon />
      </Button>
      <Popover.Content class="max-w-64" :offset="10">
        <Popover.Dialog>
          <Popover.Arrow />
          <Popover.Heading>带箭头的弹出层</Popover.Heading>
          <p class="mt-2 text-sm text-muted">箭头指向触发弹出层的元素。</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
