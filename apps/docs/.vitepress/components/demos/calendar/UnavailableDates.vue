<script setup lang="ts">
import { Calendar, Description, isWeekend, useLocale } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const { locale } = useLocale();
function isDateUnavailable(date: DateValue) {
  return isWeekend(date, locale.value);
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar aria-label="Appointment date" :is-date-unavailable="isDateUnavailable">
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
            <Calendar.Cell :date="date" />
          </Calendar.GridBody>
        </Calendar.Grid>
      </Calendar>
    <Description class="text-center">Weekends are unavailable</Description>
  </div>
</template>
