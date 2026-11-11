<script setup lang="ts">
import { ref } from "vue";
import { Calendar, CalendarDate } from "@hero-ui-vue/vue";

const value = ref<CalendarDate[] | null>([
  new CalendarDate(2024, 6, 10),
  new CalendarDate(2024, 6, 15),
]);
</script>
<template>
  <Calendar
    v-model="value"
    locale="en-US"
    selection-mode="multiple"
    :default-focused-value="new CalendarDate(2024, 6, 15)"
  >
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
</template>
