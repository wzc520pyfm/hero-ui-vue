<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">全部按钮已禁用</span>
      <ToggleButtonGroup is-disabled selection-mode="multiple">
        <ToggleButton is-icon-only aria-label="粗体" id="bold">
          <Bold />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="斜体" id="italic">
          <ToggleButtonGroup.Separator />
          <Italic />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="下划线" id="underline">
          <ToggleButtonGroup.Separator />
          <Underline />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">单个按钮已禁用</span>
      <ToggleButtonGroup selection-mode="multiple">
        <ToggleButton is-icon-only aria-label="粗体" id="bold">
          <Bold />
        </ToggleButton>
        <ToggleButton is-disabled is-icon-only aria-label="斜体" id="italic">
          <ToggleButtonGroup.Separator />
          <Italic />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="下划线" id="underline">
          <ToggleButtonGroup.Separator />
          <Underline />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  </div>
</template>
