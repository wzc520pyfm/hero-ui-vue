<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-start gap-3">
    <p class="text-sm text-muted">
      Official <code>render</code> callbacks are not ported. Use <code>class</code> and extra DOM
      attributes on <code>Tooltip.Content</code>.
    </p>
    <Tooltip :delay="0">
      <Button variant="secondary">Hover me</Button>
      <Tooltip.Content class="max-w-56" data-custom="foo">
        <p>Extra attributes fall through onto the tooltip element.</p>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
