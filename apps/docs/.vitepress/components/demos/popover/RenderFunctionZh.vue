<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4">
    <Popover>
      <Button>点击我</Button>
      <Popover.Content class="max-w-64" data-custom="foo">
        <Popover.Dialog>
          <Popover.Heading>弹出层标题</Popover.Heading>
          <p class="mt-2 text-sm text-muted">这是弹出层内容，你可以在这里放置任何内容。</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
