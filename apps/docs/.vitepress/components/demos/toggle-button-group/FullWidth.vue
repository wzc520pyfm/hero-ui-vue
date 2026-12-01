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
    <ToggleButtonGroup full-width selection-mode="single">
      <ToggleButton id="left">
        <TextAlignLeft />
        Left
      </ToggleButton>
      <ToggleButton id="center">
        <ToggleButtonGroup.Separator />
        <TextAlignCenter />
        Center
      </ToggleButton>
      <ToggleButton id="right">
        <ToggleButtonGroup.Separator />
        <TextAlignRight />
        Right
      </ToggleButton>
    </ToggleButtonGroup>
  </div>
</template>
