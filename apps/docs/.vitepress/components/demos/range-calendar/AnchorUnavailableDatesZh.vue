<script setup lang="ts">
import { Description, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const now = today(getLocalTimeZone());

function isDateUnavailable(date: DateValue, anchorDate?: DateValue | null) {
  return anchorDate != null && Math.abs(date.compare(anchorDate)) > 7;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar aria-label="行程日期" :is-date-unavailable="isDateUnavailable" :min-value="now">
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
    <Description class="text-center">选择开始日期后，仅前后 7 天内的日期可选</Description>
  </div>
</template>
