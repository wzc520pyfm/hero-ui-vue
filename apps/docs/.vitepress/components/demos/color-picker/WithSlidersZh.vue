<script setup lang="ts">
import { computed, ref } from "vue";
import {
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
  hsb: ["hue", "saturation", "brightness", "alpha"],
  hsl: ["hue", "saturation", "lightness", "alpha"],
  rgb: ["red", "green", "blue", "alpha"],
};
const spaces = ["hsl", "hsb", "rgb"] as const;
const channels = computed(() => colorChannelsByColorSpace[colorSpace.value]);
</script>
<template>
  <ColorPicker default-value="hsl(219, 58%, 93%)">
    <ColorPicker.Trigger>
      <ColorSwatch size="lg" />
      <Label>选择颜色</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover class="max-w-62 gap-2 px-2 py-3">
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
      <div class="flex flex-col gap-2">
        <ColorSlider
          v-for="channel in channels"
          :key="channel"
          :aria-label="CHANNEL_LABELS[channel]"
          :channel="channel"
          class="gap-1 px-1"
          :color-space="colorSpace"
        >
          <Label>{{ CHANNEL_LABELS[channel] }}</Label>
          <ColorSlider.Output class="text-muted" />
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </div>
    </ColorPicker.Popover>
  </ColorPicker>
</template>
