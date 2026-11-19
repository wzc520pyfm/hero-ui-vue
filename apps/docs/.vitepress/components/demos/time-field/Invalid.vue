<script setup lang="ts">
import { FieldError, Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField is-invalid is-required class="w-[256px]" name="time">
      <Label>Time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <FieldError>Please enter a valid time</FieldError>
    </TimeField>
    <TimeField is-invalid class="w-[256px]" name="invalid-time">
      <Label>Time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <FieldError>Time must be within business hours</FieldError>
    </TimeField>
  </div>
</template>
