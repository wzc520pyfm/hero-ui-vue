<script setup lang="ts">
import { Label, TimeField } from "@hero-ui-vue/vue";
import { ClockIcon } from "../gravity-icons";
</script>
<template>
  <TimeField class="w-[256px]" name="time">
    <Label>Time</Label>
    <TimeField.Group>
      <TimeField.Prefix><ClockIcon class="size-4 text-muted" /></TimeField.Prefix>
      <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
    </TimeField.Group>
  </TimeField>
</template>
