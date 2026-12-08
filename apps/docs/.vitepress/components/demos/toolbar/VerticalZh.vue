<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";
import { ArrowUturnCcwLeft, ArrowUturnCwRight } from "./icons";
</script>

<template>
  <Toolbar aria-label="工具" orientation="vertical">
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="vertical-bold" is-icon-only aria-label="粗体">
        <Bold />
      </ToggleButton>
      <ToggleButton id="vertical-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton id="vertical-underline" is-icon-only aria-label="下划线">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="撤销">
        <ArrowUturnCcwLeft />
      </Button>
      <Button is-icon-only aria-label="重做">
        <ButtonGroup.Separator />
        <ArrowUturnCwRight />
      </Button>
    </ButtonGroup>
  </Toolbar>
</template>
