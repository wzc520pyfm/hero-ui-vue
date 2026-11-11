<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="Text formatting">
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="basic-bold" is-icon-only aria-label="Bold">B</ToggleButton>
      <ToggleButton id="basic-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="basic-underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator />
        U
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup>
      <Button is-icon-only aria-label="Copy" variant="secondary">Copy</Button>
      <ButtonGroup.Separator />
      <Button is-icon-only aria-label="Cut" variant="secondary">Cut</Button>
    </ButtonGroup>
  </Toolbar>
</template>
