<script setup lang="ts">
import { Description, Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField class="w-[256px]" name="time">
      <Label>Start time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>Enter the start time</Description>
    </TimeField>
    <TimeField class="w-[256px]" name="end-time">
      <Label>End time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>Enter the end time</Description>
    </TimeField>
  </div>
</template>
