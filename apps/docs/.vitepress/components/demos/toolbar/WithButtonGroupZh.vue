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
  <Toolbar aria-label="编辑器工具栏">
    <ButtonGroup variant="tertiary">
      <Button>
        <ArrowUturnCcwLeft />
        撤销
      </Button>
      <Button>
        <ButtonGroup.Separator />
        <ArrowUturnCwRight />
        重做
      </Button>
    </ButtonGroup>
    <Separator />
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="group-bold" is-icon-only aria-label="粗体">
        <Bold />
      </ToggleButton>
      <ToggleButton id="group-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton id="group-underline" is-icon-only aria-label="下划线">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="左对齐">
        <TextAlignLeft />
      </Button>
      <Button is-icon-only aria-label="居中">
        <ButtonGroup.Separator />
        <TextAlignCenter />
      </Button>
      <Button is-icon-only aria-label="右对齐">
        <ButtonGroup.Separator />
        <TextAlignRight />
      </Button>
    </ButtonGroup>
  </Toolbar>
</template>
