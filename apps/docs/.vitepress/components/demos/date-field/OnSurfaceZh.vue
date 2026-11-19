<script setup lang="ts">
import { DateField, Description, Label, Surface } from "@hero-ui-vue/vue";
import { CalendarIcon } from "./icons";
</script>
<template>
  <Surface class="flex w-full max-w-sm flex-col gap-4 rounded-3xl p-6">
      <DateField class="w-full" name="date">
        <Label>日期</Label>
        <DateField.Group variant="secondary">
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>输入日期</Description>
      </DateField>
      <DateField class="w-full" name="date-2">
        <Label>预约日期</Label>
        <DateField.Group variant="secondary">
          <DateField.Prefix>
            <CalendarIcon class="size-4 text-muted" />
          </DateField.Prefix>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>输入预约日期</Description>
      </DateField>
  </Surface>
</template>
