<script setup lang="ts">
import { Button, ButtonGroup, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@hero-ui-vue/vue";
</script>

<template>
  <Toolbar aria-label="工具" orientation="vertical">
    <ToggleButtonGroup aria-label="文本样式" selection-mode="multiple">
      <ToggleButton id="vertical-bold" is-icon-only aria-label="粗体">B</ToggleButton>
      <ToggleButton id="vertical-italic" is-icon-only aria-label="斜体">
        <ToggleButtonGroup.Separator />
        I
      </ToggleButton>
      <ToggleButton id="vertical-underline" is-icon-only aria-label="下划线">
        <ToggleButtonGroup.Separator />
        U
      </ToggleButton>
    </ToggleButtonGroup>
    <Separator />
    <ButtonGroup>
      <Button variant="secondary">撤销</Button>
      <ButtonGroup.Separator />
      <Button variant="secondary">重做</Button>
    </ButtonGroup>
  </Toolbar>
</template>
