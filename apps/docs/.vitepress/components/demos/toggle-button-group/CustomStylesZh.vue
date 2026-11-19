<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";

const toggleClass =
  "rounded-lg text-muted data-[selected=true]:bg-accent-soft data-[selected=true]:text-accent-soft-foreground";
</script>
<template>
  <ToggleButtonGroup
    aria-label="文本格式"
    class="gap-1 rounded-xl border border-border/80 bg-surface p-1 shadow-sm"
    selection-mode="multiple"
  >
    <ToggleButton is-icon-only aria-label="粗体" :class="toggleClass" id="bold">
      <Bold />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="斜体" :class="toggleClass" id="italic">
      <Italic />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="下划线" :class="toggleClass" id="underline">
      <Underline />
    </ToggleButton>
  </ToggleButtonGroup>
</template>
