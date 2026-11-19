<script setup lang="ts">
import { DateField, Description, Label, Surface } from "@hero-ui-vue/vue";
import { CalendarIcon } from "./icons";
</script>
<template>
  <Surface class="flex w-full max-w-sm flex-col gap-4 rounded-3xl p-6">
      <DateField class="w-full" name="date">
        <Label>Date</Label>
        <DateField.Group variant="secondary">
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>Enter a date</Description>
      </DateField>
      <DateField class="w-full" name="date-2">
        <Label>Appointment date</Label>
        <DateField.Group variant="secondary">
          <DateField.Prefix>
            <CalendarIcon class="size-4 text-muted" />
          </DateField.Prefix>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>Enter a date for your appointment</Description>
      </DateField>
  </Surface>
</template>
