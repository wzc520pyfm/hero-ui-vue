<script setup lang="ts">
import { computed, ref, watch } from "vue";
import {
  ColorArea,
  Label,
  ListBox,
  Select,
  parseColor,
  type ColorChannel,
  type ColorSpace,
} from "@hero-ui-vue/vue";

const colorSpaces: Array<{ id: ColorSpace; name: string }> = [
  { id: "rgb", name: "RGB" },
  { id: "hsl", name: "HSL" },
  { id: "hsb", name: "HSB" },
];

const channelsBySpace: Record<ColorSpace, Array<{ id: ColorChannel; name: string }>> = {
  hsb: [
    { id: "hue", name: "Hue" },
    { id: "saturation", name: "Saturation" },
    { id: "brightness", name: "Brightness" },
  ],
  hsl: [
    { id: "hue", name: "Hue" },
    { id: "saturation", name: "Saturation" },
    { id: "lightness", name: "Lightness" },
  ],
  rgb: [
    { id: "red", name: "Red" },
    { id: "green", name: "Green" },
    { id: "blue", name: "Blue" },
  ],
};

const colorSpace = ref<ColorSpace>("hsb");
const color = ref(parseColor("hsb(219, 58%, 93%)"));
const xChannel = ref<ColorChannel>("saturation");
const yChannel = ref<ColorChannel>("brightness");

watch(colorSpace, (space) => {
  if (space === "rgb") {
    xChannel.value = "blue";
    yChannel.value = "green";
  } else if (space === "hsl") {
    xChannel.value = "saturation";
    yChannel.value = "lightness";
  } else {
    xChannel.value = "saturation";
    yChannel.value = "brightness";
  }
});

const channels = computed(() => channelsBySpace[colorSpace.value]);
const xChannelOptions = computed(() => channels.value.filter((c) => c.id !== yChannel.value));
const yChannelOptions = computed(() => channels.value.filter((c) => c.id !== xChannel.value));
</script>
<template>
  <div class="flex flex-col items-center gap-6">
    <div class="flex gap-4">
      <Select class="w-32" v-model="colorSpace">
        <Label>Color Space</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item v-for="space in colorSpaces" :key="space.id" :id="space.id" :text-value="space.name">
              {{ space.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
      <Select class="w-36" v-model="xChannel">
        <Label>X Axis</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item
              v-for="channel in xChannelOptions"
              :key="channel.id"
              :id="channel.id"
              :text-value="channel.name"
            >
              {{ channel.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
      <Select class="w-36" v-model="yChannel">
        <Label>Y Axis</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item
              v-for="channel in yChannelOptions"
              :key="channel.id"
              :id="channel.id"
              :text-value="channel.name"
            >
              {{ channel.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
    <ColorArea
      :color-space="colorSpace"
      v-model="color"
      :x-channel="xChannel"
      :y-channel="yChannel"
    >
      <ColorArea.Thumb />
    </ColorArea>
    <div class="flex items-center gap-3">
      <div
        class="size-8 rounded-md border border-default"
        :style="{ backgroundColor: color.toString('css') }"
      />
      <code class="rounded bg-default/50 px-2 py-1 text-sm">{{ color.toString(colorSpace) }}</code>
    </div>
  </div>
</template>
