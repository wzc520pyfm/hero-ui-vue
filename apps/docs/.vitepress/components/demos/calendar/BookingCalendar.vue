<script setup lang="ts">
import { ref } from "vue";
import { Button, Calendar, getLocalTimeZone, isWeekend, today, useLocale } from "@hero-ui-vue/vue";
import type { CalendarDate, DateValue } from "@hero-ui-vue/vue";

const selectedDate = ref<CalendarDate | null>(null);
const { locale } = useLocale();
const bookedDates = [5, 6, 12, 13, 14, 20];

function isDateUnavailable(date: DateValue) {
  return isWeekend(date, locale.value) || bookedDates.includes(date.day);
}

function showBooked(date: DateValue, isUnavailable: boolean) {
  return !isUnavailable && !isWeekend(date, locale.value) && bookedDates.includes(date.day);
}

function onChange(date: CalendarDate | null) {
  selectedDate.value = date;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar aria-label="Booking date" :is-date-unavailable="isDateUnavailable" :min-value="today(getLocalTimeZone())" :value="selectedDate" @change="onChange">
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.NavButton slot="previous" />
        <Calendar.NavButton slot="next" />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader v-slot="{ day }">
          <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
        </Calendar.GridHeader>
        <Calendar.GridBody v-slot="{ date }">
          <Calendar.Cell :date="date" v-slot="{ formattedDate, isUnavailable }">
            {{ formattedDate }}
            <Calendar.CellIndicator v-if="showBooked(date, isUnavailable)" />
          </Calendar.Cell>
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
    <div class="flex flex-col gap-2 text-center">
      <div class="flex items-center justify-center gap-4 text-xs text-muted">
        <span class="flex items-center gap-1"><span class="size-2 rounded-full bg-muted" /> Has bookings</span>
        <span class="flex items-center gap-1"><span class="size-2 rounded-full bg-default" /> Weekend/Unavailable</span>
      </div>
      <Button v-if="selectedDate" size="sm" variant="primary">Book {{ selectedDate.toString() }}</Button>
    </div>
  </div>
</template>
