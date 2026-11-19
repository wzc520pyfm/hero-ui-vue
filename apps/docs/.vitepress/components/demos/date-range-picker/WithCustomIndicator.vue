<script setup lang="ts">
import { DateField, DateRangePicker, Description, Label, RangeCalendar } from "@hero-ui-vue/vue";
import { ChevronDownIcon } from "../gravity-icons";
</script>
<template>
  <DateRangePicker class="w-80" end-name="endDate" start-name="startDate">
    <Label>Trip dates</Label>
    <DateField.Group full-width>
      <DateField.Input v-slot="{ segment }" :slot="'start'">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
          <DateRangePicker.RangeSeparator />
          <DateField.Input v-slot="{ segment }" :slot="'end'">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
      <DateField.Suffix>
        <DateRangePicker.Trigger>
          <DateRangePicker.TriggerIndicator>
            <ChevronDownIcon class="size-4" />
          </DateRangePicker.TriggerIndicator>
        </DateRangePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <Description>Replace the default calendar icon by passing custom children.</Description>
    <DateRangePicker.Popover>
      <RangeCalendar aria-label="Trip dates">
          <RangeCalendar.Header>
            <RangeCalendar.YearPickerTrigger>
              <RangeCalendar.YearPickerTriggerHeading />
              <RangeCalendar.YearPickerTriggerIndicator />
            </RangeCalendar.YearPickerTrigger>
            <RangeCalendar.NavButton slot="previous" />
            <RangeCalendar.NavButton slot="next" />
          </RangeCalendar.Header>
          <RangeCalendar.Grid>
            <RangeCalendar.GridHeader v-slot="{ day }">
              <RangeCalendar.HeaderCell>{{ day }}</RangeCalendar.HeaderCell>
            </RangeCalendar.GridHeader>
            <RangeCalendar.GridBody v-slot="{ date }">
              <RangeCalendar.Cell :date="date" />
            </RangeCalendar.GridBody>
          </RangeCalendar.Grid>
          <RangeCalendar.YearPickerGrid>
            <RangeCalendar.YearPickerGridBody v-slot="{ year }">
              <RangeCalendar.YearPickerCell :year="year" />
            </RangeCalendar.YearPickerGridBody>
          </RangeCalendar.YearPickerGrid>
        </RangeCalendar>
    </DateRangePicker.Popover>
  </DateRangePicker>
</template>
