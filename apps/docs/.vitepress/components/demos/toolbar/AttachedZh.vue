<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar is-attached aria-label="Attached toolbar">
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="attached-bold" is-icon-only aria-label="粗体">B</ToggleButton>
      <ToggleButton id="attached-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="attached-underline" is-icon-only aria-label="下划线">
        <ToggleButtonGroup.Separator />
        U
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup>
      <Button is-icon-only aria-label="复制" variant="secondary">复制</Button>
      <ButtonGroup.Separator />
      <Button is-icon-only aria-label="剪切" variant="secondary">剪切</Button>
    </ButtonGroup>
  </Toolbar>
</template>
