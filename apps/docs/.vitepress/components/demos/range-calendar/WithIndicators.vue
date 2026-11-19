<script setup lang="ts">
import { RangeCalendar, getLocalTimeZone, isToday } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const datesWithEvents = [3, 7, 12, 15, 21, 28];

function marked(date: DateValue) {
  return isToday(date, getLocalTimeZone()) || datesWithEvents.includes(date.day);
}
</script>
<template>
  <RangeCalendar aria-label="Trip dates">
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
        <RangeCalendar.Cell :date="date" v-slot="{ formattedDate }">
          {{ formattedDate }}
          <RangeCalendar.CellIndicator v-if="marked(date)" />
        </RangeCalendar.Cell>
      </RangeCalendar.GridBody>
    </RangeCalendar.Grid>
  </RangeCalendar>
</template>
