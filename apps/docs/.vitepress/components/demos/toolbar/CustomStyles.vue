<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";

const toggleClass =
  "rounded-lg data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground";
</script>
<template>
  <Toolbar
    aria-label="Formatting toolbar"
    class="gap-1 rounded-xl border border-border/80 bg-surface-secondary p-1.5"
  >
    <ToggleButtonGroup aria-label="Text style" class="gap-0.5" selection-mode="multiple">
      <ToggleButton is-icon-only aria-label="Bold" :class="toggleClass" id="bold">
        <Bold />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Italic" :class="toggleClass" id="italic">
        <Italic />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Underline" :class="toggleClass" id="underline">
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
  </Toolbar>
</template>
