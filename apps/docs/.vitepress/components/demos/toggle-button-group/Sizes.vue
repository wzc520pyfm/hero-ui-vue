<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Small</span>
      <ToggleButtonGroup selection-mode="multiple" size="sm">
        <ToggleButton is-icon-only aria-label="Bold" id="bold">
          <Bold />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Italic" id="italic">
          <ToggleButtonGroup.Separator />
          <Italic />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Underline" id="underline">
          <ToggleButtonGroup.Separator />
          <Underline />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Strikethrough" id="strikethrough">
          <ToggleButtonGroup.Separator />
          <Strikethrough />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Medium (default)</span>
      <ToggleButtonGroup selection-mode="multiple" size="md">
        <ToggleButton is-icon-only aria-label="Bold" id="bold">
          <Bold />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Italic" id="italic">
          <ToggleButtonGroup.Separator />
          <Italic />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Underline" id="underline">
          <ToggleButtonGroup.Separator />
          <Underline />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Strikethrough" id="strikethrough">
          <ToggleButtonGroup.Separator />
          <Strikethrough />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Large</span>
      <ToggleButtonGroup selection-mode="multiple" size="lg">
        <ToggleButton is-icon-only aria-label="Bold" id="bold">
          <Bold />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Italic" id="italic">
          <ToggleButtonGroup.Separator />
          <Italic />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Underline" id="underline">
          <ToggleButtonGroup.Separator />
          <Underline />
        </ToggleButton>
        <ToggleButton is-icon-only aria-label="Strikethrough" id="strikethrough">
          <ToggleButtonGroup.Separator />
          <Strikethrough />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  </div>
</template>
