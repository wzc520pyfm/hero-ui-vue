<script setup lang="ts">
import { Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official render keeps the default div and adds data-custom. TimeField has no `as` prop. -->
  <TimeField class="w-[256px]" name="time" data-custom="foo">
    <Label>Time</Label>
    <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
  </TimeField>
</template>
