<script setup lang="ts">
import { RangeCalendar, parseDate } from "@hero-ui-vue/vue";

const defaultValue = {
  start: parseDate("2025-02-03"),
  end: parseDate("2025-02-12"),
};
</script>
<template>
  <RangeCalendar aria-label="Trip dates" first-day-of-week="mon" :default-value="defaultValue">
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
</template>
