<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-start gap-3">
    <p class="text-sm text-muted">
      Official <code>render</code> callbacks are not ported. Use <code>class</code>,
      <code>as</code>, and extra DOM attributes instead.
    </p>
    <Popover>
      <Button>点击我</Button>
      <Popover.Content class="max-w-64" data-custom="foo">
        <Popover.Dialog>
          <Popover.Heading>弹出层标题</Popover.Heading>
          <p class="mt-2 text-sm text-muted">
            Extra attributes like <code>data-custom</code> fall through onto the content element.
          </p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
