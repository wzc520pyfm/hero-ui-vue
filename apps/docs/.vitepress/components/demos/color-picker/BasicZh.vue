<script setup lang="ts">
import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <ColorPicker default-value="#0485F7">
    <ColorPicker.Trigger>
      <ColorSwatch size="lg" />
      <Label>选择颜色</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover>
      <ColorArea
        aria-label="取色区域"
        class="max-w-full"
        color-space="hsb"
        x-channel="saturation"
        y-channel="brightness"
      >
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider channel="hue" class="gap-1 px-1" color-space="hsb">
        <Label>色相</Label>
        <ColorSlider.Output class="text-muted" />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker.Popover>
  </ColorPicker>
</template>
