<script setup lang="ts">
import { Calendar, DateField, DatePicker, Description, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const value = today(getLocalTimeZone());
</script>
<template>
  <DatePicker is-disabled class="w-72" name="date" :value="value">
    <Label>Date</Label>
    <DateField.Group full-width>
      <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <Description>This date picker is disabled.</Description>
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
