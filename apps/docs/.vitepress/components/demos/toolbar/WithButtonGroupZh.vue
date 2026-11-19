<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="编辑器工具栏">
    <ButtonGroup>
      <Button variant="secondary">撤销</Button>
      <ButtonGroup.Separator />
      <Button variant="secondary">重做</Button>
    </ButtonGroup>
    <Separator />
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="group-bold" is-icon-only aria-label="粗体">B</ToggleButton>
      <ToggleButton id="group-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="group-underline" is-icon-only aria-label="下划线">
        <ToggleButtonGroup.Separator />
        U
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup>
      <Button is-icon-only aria-label="左对齐" variant="secondary">Left</Button>
      <ButtonGroup.Separator />
      <Button is-icon-only aria-label="居中" variant="secondary">Center</Button>
      <ButtonGroup.Separator />
      <Button is-icon-only aria-label="右对齐" variant="secondary">Right</Button>
    </ButtonGroup>
  </Toolbar>
</template>
