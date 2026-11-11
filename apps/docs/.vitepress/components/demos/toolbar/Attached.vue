<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar is-attached aria-label="Attached toolbar">
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="attached-bold" is-icon-only aria-label="Bold">B</ToggleButton>
      <ToggleButton id="attached-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="attached-underline" is-icon-only aria-label="Underline">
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
