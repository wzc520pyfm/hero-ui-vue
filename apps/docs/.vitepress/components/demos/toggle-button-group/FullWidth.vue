<script setup lang="ts">
import { ToggleButton, ToggleButtonGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="w-full max-w-md">
    <ToggleButtonGroup full-width :default-selected-keys="['day']">
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
    </ToggleButtonGroup>
  </div>
</template>
