<script setup lang="ts">
import {
  ColorArea,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  Label,
} from "@hero-ui-vue/vue";

const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f43f5e",
];
</script>
<template>
  <ColorPicker default-value="#F43F5E">
    <ColorPicker.Trigger>
      <ColorSwatch size="lg" />
      <Label>Brand Color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover>
      <ColorArea
        aria-label="Color area"
        class="max-w-full"
        color-space="hsb"
        x-channel="saturation"
        y-channel="brightness"
      >
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider aria-label="Hue slider" channel="hue" class="gap-1 px-1" color-space="hsb">
        <Label>Hue</Label>
        <ColorSlider.Output class="text-muted" />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <ColorSwatchPicker class="justify-center px-1" size="xs">
        <ColorSwatchPicker.Item v-for="preset in presets" :key="preset" :color="preset">
          <ColorSwatchPicker.Swatch />
        </ColorSwatchPicker.Item>
      </ColorSwatchPicker>
    </ColorPicker.Popover>
  </ColorPicker>
</template>
