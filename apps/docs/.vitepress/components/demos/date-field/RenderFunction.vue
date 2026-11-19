<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official render maps to `as` on DateField and Label. Group and Input keep their default div, so data-custom falls through. -->
  <DateField as="div" class="w-[256px]" name="date" data-custom="date-field">
    <Label as="span" data-custom="date-field-label">Date</Label>
    <DateField.Group data-custom="date-field-group">
      <DateField.Input data-custom="date-field-input" v-slot="{ segment }">
        <DateField.Segment :segment="segment" />
      </DateField.Input>
    </DateField.Group>
  </DateField>
</template>
