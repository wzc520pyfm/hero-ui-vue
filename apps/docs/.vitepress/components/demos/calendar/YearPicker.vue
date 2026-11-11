<script setup lang="ts">
import { Calendar, CalendarDate } from "@hero-ui-vue/vue";
</script>
<template>
  <Calendar locale="en-US" :default-focused-value="new CalendarDate(2024, 6, 15)">
    <Calendar.Header>
      <Calendar.YearPickerTrigger>
        <Calendar.YearPickerTriggerHeading />
        <Calendar.YearPickerTriggerIndicator />
      </Calendar.YearPickerTrigger>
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
    <Calendar.YearPickerGrid :visible-years="12">
      <Calendar.YearPickerGridBody v-slot="{ year }">
        <Calendar.YearPickerCell :year="year" />
      </Calendar.YearPickerGridBody>
    </Calendar.YearPickerGrid>
  </Calendar>
</template>
