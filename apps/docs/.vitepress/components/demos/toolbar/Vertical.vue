<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";
import { ArrowUturnCcwLeft, ArrowUturnCwRight } from "./icons";
</script>

<template>
  <Toolbar aria-label="Tools" orientation="vertical">
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="vertical-bold" is-icon-only aria-label="Bold">
        <Bold />
      </ToggleButton>
      <ToggleButton id="vertical-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton id="vertical-underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="Undo">
        <ArrowUturnCcwLeft />
      </Button>
      <Button is-icon-only aria-label="Redo">
        <ButtonGroup.Separator />
        <ArrowUturnCwRight />
      </Button>
    </ButtonGroup>
  </Toolbar>
</template>
