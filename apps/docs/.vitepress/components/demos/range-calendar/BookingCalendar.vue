<script setup lang="ts">
import { ref } from "vue";
import { Button, RangeCalendar, getLocalTimeZone, isWeekend, today, useLocale } from "@hero-ui-vue/vue";
import type { DateValue, RangeCalendarValue } from "@hero-ui-vue/vue";

const selectedRange = ref<RangeCalendarValue>(null);
const { locale } = useLocale();
const blockedDates = [5, 6, 12, 13, 14, 20];

function isDateUnavailable(date: DateValue) {
  return isWeekend(date, locale.value) || blockedDates.includes(date.day);
}

function showBlocked(date: DateValue, isUnavailable: boolean) {
  return !isUnavailable && !isWeekend(date, locale.value) && blockedDates.includes(date.day);
}

function onChange(next: RangeCalendarValue) {
  selectedRange.value = next;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar
      aria-label="Booking range"
      :is-date-unavailable="isDateUnavailable"
      :min-value="today(getLocalTimeZone())"
      :value="selectedRange"
      @change="onChange"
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
          <RangeCalendar.Cell :date="date" v-slot="{ formattedDate, isUnavailable }">
            {{ formattedDate }}
            <RangeCalendar.CellIndicator v-if="showBlocked(date, isUnavailable)" />
          </RangeCalendar.Cell>
        </RangeCalendar.GridBody>
      </RangeCalendar.Grid>
    </RangeCalendar>
    <div class="flex flex-col gap-2 text-center">
      <div class="flex items-center justify-center gap-4 text-xs text-muted">
        <span class="flex items-center gap-1"><span class="size-2 rounded-full bg-muted" /> Blocked dates</span>
        <span class="flex items-center gap-1"><span class="size-2 rounded-full bg-default" /> Weekend/Unavailable</span>
      </div>
      <Button v-if="selectedRange" size="sm" variant="primary">Book {{ selectedRange.start.toString() }} -> {{ selectedRange.end.toString() }}</Button>
    </div>
  </div>
</template>
