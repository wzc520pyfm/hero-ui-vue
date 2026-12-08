<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";
import {
  ArrowUturnCcwLeft,
  ArrowUturnCwRight,
  TextAlignCenter,
  TextAlignLeft,
  TextAlignRight,
} from "./icons";
</script>

<template>
  <Toolbar aria-label="Editor toolbar">
    <ButtonGroup variant="tertiary">
      <Button>
        <ArrowUturnCcwLeft />
        Undo
      </Button>
      <Button>
        <ButtonGroup.Separator />
        <ArrowUturnCwRight />
        Redo
      </Button>
    </ButtonGroup>
    <Separator />
    <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
      <ToggleButton id="group-bold" is-icon-only aria-label="Bold">
        <Bold />
      </ToggleButton>
      <ToggleButton id="group-italic" is-icon-only aria-label="Italic">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton id="group-underline" is-icon-only aria-label="Underline">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="Align left">
        <TextAlignLeft />
      </Button>
      <Button is-icon-only aria-label="Align center">
        <ButtonGroup.Separator />
        <TextAlignCenter />
      </Button>
      <Button is-icon-only aria-label="Align right">
        <ButtonGroup.Separator />
        <TextAlignRight />
      </Button>
    </ButtonGroup>
  </Toolbar>
</template>
