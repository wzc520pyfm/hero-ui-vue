<script setup lang="ts">
import { computed, ref } from "vue";
import {
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  Label,
  ListBox,
  Select,
  type ColorChannel,
  type ColorSpace,
} from "@hero-ui-vue/vue";

const CHANNEL_LABELS: Record<ColorChannel, string> = {
  alpha: "透明度",
  blue: "蓝",
  brightness: "亮度",
  green: "绿",
  hue: "色相",
  lightness: "明度",
  red: "红",
  saturation: "饱和度",
};

const colorSpace = ref<ColorSpace>("hsl");
const colorChannelsByColorSpace: Record<ColorSpace, ColorChannel[]> = {
  hsb: ["hue", "saturation", "brightness"],
  hsl: ["hue", "saturation", "lightness"],
  rgb: ["red", "green", "blue"],
};
const spaces = ["hsl", "hsb", "rgb"] as const;
const channels = computed(() => colorChannelsByColorSpace[colorSpace.value]);
</script>
<template>
  <ColorPicker default-value="hsla(220, 90%, 50%, 0.8)">
    <ColorPicker.Trigger>
      <ColorSwatch size="lg" />
      <Label>选择颜色</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover class="max-w-62 gap-2">
      <ColorArea class="max-w-full" color-space="hsb" x-channel="saturation" y-channel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider channel="hue" class="gap-1 px-1" color-space="hsb">
        <Label>色相</Label>
        <ColorSlider.Output class="text-muted" />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
      <Select aria-label="色彩空间" v-model="colorSpace" variant="secondary">
        <Select.Trigger>
          <Select.Value class="uppercase" />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item v-for="space in spaces" :key="space" class="uppercase" :id="space" :text-value="space">
              {{ space }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
      <div class="grid w-full grid-cols-3 items-center gap-2">
        <ColorField
          v-for="channel in channels"
          :key="channel"
          :aria-label="CHANNEL_LABELS[channel]"
          :channel="channel"
          :color-space="colorSpace"
        >
          <ColorField.Group variant="secondary">
            <ColorField.Input />
          </ColorField.Group>
        </ColorField>
      </div>
    </ColorPicker.Popover>
  </ColorPicker>
</template>
