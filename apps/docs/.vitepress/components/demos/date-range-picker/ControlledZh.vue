<script setup lang="ts">
import { ref } from "vue";
import { Button, DateField, DateRangePicker, Description, Label, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

type DateRange = { start: DateValue; end: DateValue };
const start = today(getLocalTimeZone());
const value = ref<DateRange | null>({ end: start.add({ days: 4 }), start });

function onChange(next: DateRange | null) {
  value.value = next;
}

function setWeek() {
  const nextStart = today(getLocalTimeZone());
  value.value = { end: nextStart.add({ days: 6 }), start: nextStart };
}

function clear() {
  value.value = null;
}
</script>
<template>
  <div class="flex w-80 flex-col gap-4">
    <DateRangePicker end-name="endDate" start-name="startDate" :value="value" @change="onChange">
      <Label>出行日期</Label>
      <DateField.Group full-width>
        <DateField.Input v-slot="{ segment }" :slot="'start'">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
          <DateRangePicker.RangeSeparator />
          <DateField.Input v-slot="{ segment }" :slot="'end'">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
        <DateField.Suffix>
          <DateRangePicker.Trigger><DateRangePicker.TriggerIndicator /></DateRangePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <DateRangePicker.Popover>
        <RangeCalendar aria-label="出行日期">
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
    <Description>当前值：{{ value ? value.start.toString() + " 至 " + value.end.toString() : "（空）" }}</Description>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="setWeek">设为一周</Button>
      <Button variant="tertiary" @press="clear">清空</Button>
    </div>
  </div>
</template>
