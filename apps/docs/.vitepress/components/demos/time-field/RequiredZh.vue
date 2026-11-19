<script setup lang="ts">
import { Description, Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField is-required class="w-[256px]" name="time">
      <Label>时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
    </TimeField>
    <TimeField is-required class="w-[256px]" name="appointment-time">
      <Label>预约时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>必填项</Description>
    </TimeField>
  </div>
</template>
