<script setup lang="ts">
import {
  ToggleButton,
  ToggleButtonGroup,
  type ToggleButtonGroupOrientation,
  type ToggleButtonSize,
} from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";

defineProps<{
  size?: ToggleButtonSize;
  orientation?: ToggleButtonGroupOrientation;
  isDetached?: boolean;
  isDisabled?: boolean;
}>();
</script>
<template>
  <ToggleButtonGroup v-bind="$props" selection-mode="multiple">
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
</template>
