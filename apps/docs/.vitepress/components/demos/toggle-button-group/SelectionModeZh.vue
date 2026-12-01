<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import {
  Bold,
  Italic,
  Strikethrough,
  TextAlignCenter,
  TextAlignLeft,
  TextAlignRight,
  Underline,
} from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">单选</span>
      <ToggleButtonGroup :default-selected-keys="['center']" selection-mode="single">
        <ToggleButton id="left">
          <TextAlignLeft />
          左对齐
        </ToggleButton>
        <ToggleButton id="center">
          <ToggleButtonGroup.Separator />
          <TextAlignCenter />
          居中
        </ToggleButton>
        <ToggleButton id="right">
          <ToggleButtonGroup.Separator />
          <TextAlignRight />
          右对齐
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">多选</span>
      <ToggleButtonGroup :default-selected-keys="['bold', 'underline']" selection-mode="multiple">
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
        <ToggleButton is-icon-only aria-label="删除线" id="strikethrough">
          <ToggleButtonGroup.Separator />
          <Strikethrough />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  </div>
</template>
