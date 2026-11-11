<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="Editor toolbar">
    <ButtonGroup>
      <Button variant="secondary">Undo</Button>
      <ButtonGroup.Separator />
      <Button variant="secondary">Redo</Button>
    </ButtonGroup>
    <Separator />
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="group-bold" is-icon-only aria-label="Bold">B</ToggleButton>
      <ToggleButton id="group-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="group-underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator />
        U
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup>
      <Button is-icon-only aria-label="Align left" variant="secondary">Left</Button>
      <ButtonGroup.Separator />
      <Button is-icon-only aria-label="Align center" variant="secondary">Center</Button>
      <ButtonGroup.Separator />
      <Button is-icon-only aria-label="Align right" variant="secondary">Right</Button>
    </ButtonGroup>
  </Toolbar>
</template>
