<script setup lang="ts">
import { ColorArea, ColorPicker, ColorSlider, ColorSwatch, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <ColorPicker default-value="#0485F7">
    <ColorPicker.Trigger class="rounded-xl bg-default-soft px-3 py-2">
      <ColorSwatch size="lg" />
      <Label class="font-medium text-foreground">Theme color</Label>
    </ColorPicker.Trigger>
    <ColorPicker.Popover class="bg-surface">
      <ColorArea
        aria-label="Color area"
        class="max-w-full"
        color-space="hsb"
        x-channel="saturation"
        y-channel="brightness"
      >
        <ColorArea.Thumb />
      </ColorArea>
      <ColorSlider channel="hue" class="gap-1 px-1" color-space="hsb">
        <Label>Hue</Label>
        <ColorSlider.Output class="text-muted" />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker.Popover>
  </ColorPicker>
</template>
