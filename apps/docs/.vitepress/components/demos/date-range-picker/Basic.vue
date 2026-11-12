<script setup lang="ts">
import { DateField, DateRangePicker, Label, RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <DateRangePicker locale="en-US" :should-force-leading-zeros="true">
    <Label>Trip dates</Label>
    <DateField.Group>
      <DateField.InputContainer>
        <DateField.Input v-slot="{ segment }" :slot="'start'">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        <DateRangePicker.RangeSeparator />
        <DateField.Input v-slot="{ segment }" :slot="'end'">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.InputContainer>
      <DateField.Suffix>
        <DateRangePicker.Trigger>
          <DateRangePicker.TriggerIndicator />
        </DateRangePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DateRangePicker.Popover>
      <RangeCalendar locale="en-US" aria-label="Choose trip dates">
        <RangeCalendar.Header>
          <RangeCalendar.Heading />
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
      </RangeCalendar>
    </DateRangePicker.Popover>
  </DateRangePicker>
</template>
