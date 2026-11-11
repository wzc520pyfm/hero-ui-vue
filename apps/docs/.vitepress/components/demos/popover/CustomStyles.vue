<script setup lang="ts">
import { Button, Popover } from "@hero-ui-vue/vue";
</script>
<template>
  <Popover>
    <Button>Custom styles</Button>
    <Popover.Content class="max-w-64 rounded-2xl border border-accent/30 shadow-lg">
      <Popover.Dialog>
        <Popover.Heading class="text-accent">Custom popover</Popover.Heading>
        <p class="mt-2 text-sm text-muted">Pass Tailwind classes with <code>class</code>.</p>
      </Popover.Dialog>
    </Popover.Content>
  </Popover>
</template>
