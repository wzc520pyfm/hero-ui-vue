<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "./icons";
</script>
<template>
  <div class="flex items-start gap-8">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Horizontal</span>
      <ToggleButtonGroup orientation="horizontal" selection-mode="multiple">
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
      </ToggleButtonGroup>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">Vertical</span>
      <ToggleButtonGroup orientation="vertical" selection-mode="multiple">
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
      </ToggleButtonGroup>
    </div>
  </div>
</template>
