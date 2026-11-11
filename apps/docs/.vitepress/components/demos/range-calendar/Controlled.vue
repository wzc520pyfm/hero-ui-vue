<script setup lang="ts">
import { ref } from "vue";
import { CalendarDate, RangeCalendar } from "@hero-ui-vue/vue";

const value = ref({
  start: new CalendarDate(2024, 6, 10),
  end: new CalendarDate(2024, 6, 18),
});
</script>
<template>
  <div class="flex flex-col gap-3">
    <p class="text-sm">{{ value.start.toString() }} – {{ value.end.toString() }}</p>
    <RangeCalendar
      v-model="value"
      locale="en-US"
      :default-focused-value="value.start"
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
  </div>
</template>
