<script setup lang="ts">
import { ref } from "vue";
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
const selectedKeys = ref(new Set<string>(["day"]));
</script>
<template>
  <div class="flex flex-col gap-3">
    <ToggleButtonGroup v-model:selected-keys="selectedKeys" selection-mode="single">
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
    </ToggleButtonGroup>
    <p class="text-sm opacity-70">Selected: {{ [...selectedKeys].join(", ") }}</p>
  </div>
</template>
