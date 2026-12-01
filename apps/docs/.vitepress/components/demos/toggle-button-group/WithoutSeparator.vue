<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
import { Bold, Italic, Strikethrough, Underline } from "./icons";
</script>
<template>
  <ToggleButtonGroup selection-mode="multiple">
    <ToggleButton is-icon-only aria-label="Bold" id="bold">
      <Bold />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="Italic" id="italic">
      <Italic />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="Underline" id="underline">
      <Underline />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="Strikethrough" id="strikethrough">
      <Strikethrough />
    </ToggleButton>
  </ToggleButtonGroup>
</template>
