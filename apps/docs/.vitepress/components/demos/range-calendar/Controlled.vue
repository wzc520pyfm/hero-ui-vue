<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  ButtonGroup,
  Description,
  RangeCalendar,
  getLocalTimeZone,
  parseDate,
  startOfMonth,
  startOfWeek,
  today,
  useLocale,
} from "@hero-ui-vue/vue";
import type { DateValue, RangeCalendarValue } from "@hero-ui-vue/vue";

const value = ref<RangeCalendarValue>(null);
const focusedDate = ref<DateValue>(parseDate("2025-12-25"));
const { locale } = useLocale();

function focusToday() {
  focusedDate.value = today(getLocalTimeZone());
}

function focusNextWeek() {
  focusedDate.value = startOfWeek(today(getLocalTimeZone()).add({ weeks: 1 }), locale.value);
}

function focusNextMonth() {
  focusedDate.value = startOfMonth(today(getLocalTimeZone()).add({ months: 1 }));
}

function setOneWeek() {
  const start = today(getLocalTimeZone());
  value.value = { end: start.add({ days: 6 }), start };
  focusedDate.value = start;
}

function setHolidays() {
  const start = parseDate("2025-12-20");
  value.value = { end: parseDate("2025-12-31"), start };
  focusedDate.value = start;
}

function clearRange() {
  value.value = null;
}

function onChange(next: RangeCalendarValue) {
  value.value = next;
}

function onFocusChange(next: DateValue) {
  focusedDate.value = next;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <ButtonGroup variant="tertiary">
      <Button @press="focusToday">This week</Button>
      <Button @press="focusNextWeek">Next week</Button>
      <Button @press="focusNextMonth">Next month</Button>
    </ButtonGroup>
    <RangeCalendar
      aria-label="Trip dates"
      first-day-of-week="mon"
      :focused-value="focusedDate"
      :value="value"
      @change="onChange"
      @focus-change="onFocusChange"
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
    <Description class="text-center">
      Selected range: {{ value ? `${value.start.toString()} -> ${value.end.toString()}` : "(none)" }}
    </Description>
    <div class="flex gap-2">
      <Button size="sm" variant="secondary" @press="setOneWeek">Set 1 week</Button>
      <Button size="sm" variant="secondary" @press="setHolidays">Set Holidays</Button>
      <Button size="sm" variant="tertiary" @press="clearRange">Clear</Button>
    </div>
  </div>
</template>
