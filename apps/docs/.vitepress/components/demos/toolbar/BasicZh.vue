<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
import { Bold, Italic, Underline } from "../../icons";
import { Copy, Scissors } from "./icons";
</script>

<template>
  <Toolbar aria-label="文本格式">
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="basic-bold" is-icon-only aria-label="粗体">
        <Bold />
      </ToggleButton>
      <ToggleButton id="basic-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        <Italic />
      </ToggleButton>
      <ToggleButton id="basic-underline" is-icon-only aria-label="下划线">
        <ToggleButtonGroup.Separator />
        <Underline />
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup variant="tertiary">
      <Button is-icon-only aria-label="复制">
        <Copy />
      </Button>
      <Button is-icon-only aria-label="剪切">
        <ButtonGroup.Separator />
        <Scissors />
      </Button>
    </ButtonGroup>
  </Toolbar>
</template>
