<script setup lang="ts">
import { Calendar, DateField, DatePicker, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official render maps to `as` on the root and Label. Group, input, and trigger keep their default elements, so data-custom falls through. -->
  <DatePicker as="div" class="w-72" name="date" data-custom="date-picker">
    <Label as="span" data-custom="date-picker-label">Date</Label>
    <DateField.Group full-width data-custom="date-field-group">
      <DateField.Input data-custom="date-field-input" v-slot="{ segment }">
        <DateField.Segment :segment="segment" data-custom="date-field-segment" />
      </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger data-custom="date-picker-trigger">
          <DatePicker.TriggerIndicator />
        </DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DatePicker.Popover>
      <Calendar aria-label="Event date">
          <Calendar.Header>
            <Calendar.YearPickerTrigger>
              <Calendar.YearPickerTriggerHeading />
              <Calendar.YearPickerTriggerIndicator />
            </Calendar.YearPickerTrigger>
            <Calendar.NavButton slot="previous" />
            <Calendar.NavButton slot="next" />
          </Calendar.Header>
          <Calendar.Grid>
            <Calendar.GridHeader v-slot="{ day }">
              <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
            </Calendar.GridHeader>
            <Calendar.GridBody v-slot="{ date }">
              <Calendar.Cell :date="date" />
            </Calendar.GridBody>
          </Calendar.Grid>
          <Calendar.YearPickerGrid>
            <Calendar.YearPickerGridBody v-slot="{ year }">
              <Calendar.YearPickerCell :year="year" />
            </Calendar.YearPickerGridBody>
          </Calendar.YearPickerGrid>
        </Calendar>
    </DatePicker.Popover>
  </DatePicker>
</template>
