<script setup lang="ts">
import { Description, Label, TimeField, Time, getLocalTimeZone, now } from "@hero-ui-vue/vue";

const currentTime = now(getLocalTimeZone());
const timeValue = new Time(currentTime.hour, currentTime.minute, currentTime.second);
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField is-disabled class="w-[256px]" name="time" :value="timeValue">
      <Label>Time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>This time field is disabled</Description>
    </TimeField>
    <TimeField is-disabled class="w-[256px]" name="time-empty">
      <Label>Time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>This time field is disabled</Description>
    </TimeField>
  </div>
</template>
