<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <span class="text-sm text-muted">All buttons disabled</span>
      <ToggleButtonGroup is-disabled selection-mode="multiple">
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
      <span class="text-sm text-muted">Individual button disabled</span>
      <ToggleButtonGroup selection-mode="multiple">
        <ToggleButton is-icon-only aria-label="Bold" id="bold">
          <Bold />
        </ToggleButton>
        <ToggleButton is-disabled is-icon-only aria-label="Italic" id="italic">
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
