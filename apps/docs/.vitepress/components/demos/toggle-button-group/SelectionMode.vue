<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ToggleButtonGroup selection-mode="single" :default-selected-keys="['day']">
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
    </ToggleButtonGroup>
    <ToggleButtonGroup selection-mode="multiple" :default-selected-keys="['day', 'week']">
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
    </ToggleButtonGroup>
  </div>
</template>
