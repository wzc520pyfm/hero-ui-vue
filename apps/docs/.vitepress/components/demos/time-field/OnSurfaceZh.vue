<script setup lang="ts">
import { Description, Label, Surface, TimeField } from "@hero-ui-vue/vue";
import { ClockIcon } from "../gravity-icons";
</script>
<template>
  <Surface class="flex w-full max-w-sm flex-col gap-4 rounded-3xl p-6">
    <TimeField class="w-full" name="time">
      <Label>时间</Label>
      <TimeField.Group variant="secondary">
        <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
      </TimeField.Group>
      <Description>输入时间</Description>
    </TimeField>
    <TimeField class="w-full" name="time-2">
      <Label>预约时间</Label>
      <TimeField.Group variant="secondary">
        <TimeField.Prefix><ClockIcon class="size-4 text-muted" /></TimeField.Prefix>
        <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
      </TimeField.Group>
      <Description>输入预约时间</Description>
    </TimeField>
  </Surface>
</template>
