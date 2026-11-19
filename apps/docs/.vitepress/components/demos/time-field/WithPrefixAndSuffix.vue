<script setup lang="ts">
import { Description, Label, TimeField } from "@hero-ui-vue/vue";
import { ChevronDownIcon, ClockIcon } from "../gravity-icons";
</script>
<template>
  <TimeField class="w-[256px]" name="time">
    <Label>Time</Label>
    <TimeField.Group>
      <TimeField.Prefix><ClockIcon class="size-4 text-muted" /></TimeField.Prefix>
      <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
      <TimeField.Suffix><ChevronDownIcon class="size-4 text-muted" /></TimeField.Suffix>
    </TimeField.Group>
    <Description>Enter a time</Description>
  </TimeField>
</template>
