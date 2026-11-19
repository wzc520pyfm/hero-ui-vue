<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  Label,
  parseColor,
} from "@hero-ui-vue/vue";

const color = ref(parseColor("#325578"));
const colorPresets = [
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

function shuffleColor() {
  const randomHue = Math.floor(Math.random() * 360);
  const randomSaturation = 50 + Math.floor(Math.random() * 50);
  const randomLightness = 40 + Math.floor(Math.random() * 30);
  color.value = parseColor(`hsl(${randomHue}, ${randomSaturation}%, ${randomLightness}%)`);
}
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorPicker v-model="color">
      <ColorPicker.Trigger>
        <ColorSwatch size="lg" />
        <Label>选择颜色</Label>
      </ColorPicker.Trigger>
      <ColorPicker.Popover class="gap-2">
        <ColorSwatchPicker class="justify-center pt-2" size="xs">
          <ColorSwatchPicker.Item v-for="preset in colorPresets" :key="preset" :color="preset">
            <ColorSwatchPicker.Swatch />
          </ColorSwatchPicker.Item>
        </ColorSwatchPicker>
        <ColorArea
          aria-label="取色区域"
          class="max-w-full"
          color-space="hsb"
          x-channel="saturation"
          y-channel="brightness"
        >
          <ColorArea.Thumb />
        </ColorArea>
        <div class="flex items-center gap-2 px-1">
          <ColorSlider aria-label="色相滑块" channel="hue" class="flex-1" color-space="hsb">
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>
          <Button is-icon-only aria-label="随机颜色" size="sm" variant="tertiary" @press="shuffleColor">
            Shuffle
          </Button>
        </div>
        <ColorField aria-label="颜色">
          <ColorField.Group variant="secondary">
            <ColorField.Prefix>
              <ColorSwatch size="xs" />
            </ColorField.Prefix>
            <ColorField.Input />
          </ColorField.Group>
        </ColorField>
      </ColorPicker.Popover>
    </ColorPicker>
    <p class="w-60 text-sm text-muted">
      已选： <span class="font-medium">{{ color.toString("hex") }}</span>
    </p>
  </div>
</template>
