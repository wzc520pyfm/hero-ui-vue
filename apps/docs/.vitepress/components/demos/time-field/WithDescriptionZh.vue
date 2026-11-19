<script setup lang="ts">
import { Description, Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField class="w-[256px]" name="time">
      <Label>开始时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>输入开始时间</Description>
    </TimeField>
    <TimeField class="w-[256px]" name="end-time">
      <Label>结束时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>输入结束时间</Description>
    </TimeField>
  </div>
</template>
