<script setup lang="ts">
import { Description, Label, Surface, TimeField } from "@hero-ui-vue/vue";
import { ClockIcon } from "../gravity-icons";
</script>
<template>
  <Surface class="flex w-full max-w-sm flex-col gap-4 rounded-3xl p-6">
    <TimeField class="w-full" name="time">
      <Label>Time</Label>
      <TimeField.Group variant="secondary">
        <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
      </TimeField.Group>
      <Description>Enter a time</Description>
    </TimeField>
    <TimeField class="w-full" name="time-2">
      <Label>Appointment time</Label>
      <TimeField.Group variant="secondary">
        <TimeField.Prefix><ClockIcon class="size-4 text-muted" /></TimeField.Prefix>
        <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
      </TimeField.Group>
      <Description>Enter a time for your appointment</Description>
    </TimeField>
  </Surface>
</template>
