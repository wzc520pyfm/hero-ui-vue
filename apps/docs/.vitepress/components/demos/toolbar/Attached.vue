<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";
import { Copy, Scissors } from "./icons";
</script>

<template>
  <Toolbar is-attached aria-label="Text formatting">
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="attached-bold" is-icon-only aria-label="Bold">
        <Bold />
      </ToggleButton>
      <ToggleButton id="attached-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton id="attached-underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="Copy">
        <Copy />
      </Button>
      <Button is-icon-only aria-label="Cut">
        <ButtonGroup.Separator />
        <Scissors />
      </Button>
    </ButtonGroup>
  </Toolbar>
</template>
