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
  <div class="w-full max-w-md space-y-3">
    <ToggleButtonGroup full-width selection-mode="multiple">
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
    <ToggleButtonGroup full-width selection-mode="single">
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
</template>
