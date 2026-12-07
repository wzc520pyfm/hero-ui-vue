<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex items-center gap-4">
    <Popover>
      <Button>Click me</Button>
      <Popover.Content class="max-w-64" data-custom="foo">
        <Popover.Dialog>
          <Popover.Heading>Popover Title</Popover.Heading>
          <p class="mt-2 text-sm text-muted">This is the popover content. You can put any content here.</p>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
