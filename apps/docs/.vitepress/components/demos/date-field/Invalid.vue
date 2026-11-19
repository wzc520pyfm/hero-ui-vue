<script setup lang="ts">
import { DateField, FieldError, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
      <DateField is-required class="w-[256px]" name="date" is-invalid>
        <Label>Date</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <FieldError>Please enter a valid date</FieldError>
      </DateField>
      <DateField class="w-[256px]" name="invalid-date" is-invalid>
        <Label>Date</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <FieldError>Date must be in the future</FieldError>
      </DateField>
  </div>
</template>
