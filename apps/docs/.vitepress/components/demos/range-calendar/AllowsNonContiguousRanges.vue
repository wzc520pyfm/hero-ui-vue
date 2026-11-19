<script setup lang="ts">
import { Description, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const now = today(getLocalTimeZone());
const blockedRanges = [
  [now.add({ days: 2 }), now.add({ days: 5 })],
  [now.add({ days: 12 }), now.add({ days: 13 })],
] as const;
const defaultValue = { end: now.add({ days: 9 }), start: now.add({ days: 1 }) };

function isDateUnavailable(date: DateValue) {
  return blockedRanges.some(([start, end]) => date.compare(start) >= 0 && date.compare(end) <= 0);
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar
      allows-non-contiguous-ranges
      aria-label="Trip dates"
      first-day-of-week="mon"
      :default-value="defaultValue"
      :is-date-unavailable="isDateUnavailable"
    >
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
    <Description class="text-center">Non-contiguous ranges are allowed across unavailable dates</Description>
  </div>
</template>
