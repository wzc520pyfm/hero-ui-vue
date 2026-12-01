<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">小</span>
      <ToggleButtonGroup selection-mode="multiple" size="sm">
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
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">中（默认）</span>
      <ToggleButtonGroup selection-mode="multiple" size="md">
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
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">大</span>
      <ToggleButtonGroup selection-mode="multiple" size="lg">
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
