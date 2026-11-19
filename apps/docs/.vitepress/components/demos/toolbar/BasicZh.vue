<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="文本格式">
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="basic-bold" is-icon-only aria-label="粗体">B</ToggleButton>
      <ToggleButton id="basic-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="basic-underline" is-icon-only aria-label="下划线">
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
