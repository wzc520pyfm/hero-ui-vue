<script setup lang="ts">
import { Label, TimeField } from "@hero-ui-vue/vue";
import { ChevronDownIcon, ClockIcon } from "../gravity-icons";
</script>
<template>
  <div class="w-[400px] space-y-4">
    <TimeField full-width name="time">
      <Label>Time</Label>
      <TimeField.Group full-width><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
    </TimeField>
    <TimeField full-width name="time-icons">
      <Label>Time</Label>
      <TimeField.Group full-width>
        <TimeField.Prefix><ClockIcon class="size-4 text-muted" /></TimeField.Prefix>
        <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
        <TimeField.Suffix><ChevronDownIcon class="size-4 text-muted" /></TimeField.Suffix>
      </TimeField.Group>
    </TimeField>
  </div>
</template>
