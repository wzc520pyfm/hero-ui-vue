<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="Tools" orientation="vertical">
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="vertical-bold" is-icon-only aria-label="Bold">B</ToggleButton>
      <ToggleButton id="vertical-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="vertical-underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator />
        U
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup>
      <Button variant="secondary">Undo</Button>
      <ButtonGroup.Separator />
      <Button variant="secondary">Redo</Button>
    </ButtonGroup>
  </Toolbar>
</template>
