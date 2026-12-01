<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";
</script>
<template>
  <ToggleButtonGroup selection-mode="multiple">
    <ToggleButton is-icon-only aria-label="粗体" id="bold">
      <Bold />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="斜体" id="italic">
      <Italic />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="下划线" id="underline">
      <Underline />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="删除线" id="strikethrough">
      <Strikethrough />
    </ToggleButton>
  </ToggleButtonGroup>
</template>
