<script setup lang="ts">
import { ref } from "vue";
import { ColorField, ColorSwatch, Label, parseColor, type Color } from "@hero-ui-vue/vue";

const color = ref<Color | null>(parseColor("#7F007F"));
</script>
<template>
  <div class="flex flex-col gap-4">
    <p class="text-sm text-muted">Edit individual HSL channels:</p>
    <div class="flex gap-4">
      <ColorField channel="hue" class="w-[100px]" color-space="hsl" name="hue" v-model="color">
        <Label>Hue</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
      <ColorField channel="saturation" class="w-[100px]" color-space="hsl" name="saturation" v-model="color">
        <Label>Saturation</Label>
        <ColorField.Group>
          <ColorField.Input />
          <ColorField.Suffix>
            <span class="text-sm text-muted">%</span>
          </ColorField.Suffix>
        </ColorField.Group>
      </ColorField>
      <ColorField channel="lightness" class="w-[100px]" color-space="hsl" name="lightness" v-model="color">
        <Label>Lightness</Label>
        <ColorField.Group>
          <ColorField.Input />
          <ColorField.Suffix>
            <span class="text-sm text-muted">%</span>
          </ColorField.Suffix>
        </ColorField.Group>
      </ColorField>
    </div>
    <div class="flex items-center gap-2">
      <ColorSwatch :color="color ?? undefined" size="md" />
      <span class="text-sm">Current: {{ color ? color.toString("hex") : "(empty)" }}</span>
    </div>
  </div>
</template>
