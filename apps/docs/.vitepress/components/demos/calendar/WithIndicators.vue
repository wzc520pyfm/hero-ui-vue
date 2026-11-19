<script setup lang="ts">
import { Calendar, getLocalTimeZone, isToday } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const datesWithEvents = [3, 7, 12, 15, 21, 28];

function marked(date: DateValue) {
  return isToday(date, getLocalTimeZone()) || datesWithEvents.includes(date.day);
}
</script>
<template>
  <Calendar aria-label="Event date">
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
        <Calendar.Cell :date="date" v-slot="{ formattedDate }">
          {{ formattedDate }}
          <Calendar.CellIndicator v-if="marked(date)" />
        </Calendar.Cell>
      </Calendar.GridBody>
    </Calendar.Grid>
  </Calendar>
</template>
