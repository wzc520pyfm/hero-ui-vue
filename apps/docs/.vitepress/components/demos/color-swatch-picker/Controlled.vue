<script setup lang="ts">
import { ref } from "vue";
import { ColorSwatchPicker, parseColor } from "@hero-ui-vue/vue";

const colors = ["#F43F5E", "#D946EF", "#8B5CF6", "#3B82F6", "#06B6D4", "#10B981", "#84CC16"];
const value = ref(parseColor("#F43F5E"));
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorSwatchPicker v-model="value">
      <ColorSwatchPicker.Item v-for="color in colors" :key="color" :color="color">
        <ColorSwatchPicker.Swatch />
        <ColorSwatchPicker.Indicator />
      </ColorSwatchPicker.Item>
    </ColorSwatchPicker>
    <p class="text-sm text-muted">
      Selected: <span class="font-medium">{{ value.toString("hex") }}</span>
    </p>
  </div>
</template>
