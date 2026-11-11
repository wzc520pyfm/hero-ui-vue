<script setup lang="ts">
import { Button, Tooltip } from "@hero-ui-vue/vue";
import { CircleInfo } from "../../icons";
</script>
<template>
  <div class="flex items-center gap-6">
    <Tooltip :delay="0">
      <Tooltip.Trigger>
        <span class="inline-flex cursor-default items-center gap-1 underline decoration-dotted">
          Hover the term
          <CircleInfo class="size-3.5" />
        </span>
      </Tooltip.Trigger>
      <Tooltip.Content>
        <p>Use Tooltip.Trigger around any custom element.</p>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0" trigger="focus">
      <Button variant="secondary">Focus trigger</Button>
      <Tooltip.Content>
        <p>This tooltip uses <code>trigger="focus"</code>.</p>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
