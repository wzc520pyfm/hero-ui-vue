<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, RangeCalendar, parseDate } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const focusedDate = ref<DateValue>(parseDate("2025-06-15"));

function setFocused(date: DateValue) {
  focusedDate.value = date;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar aria-label="Trip dates" first-day-of-week="mon" :focused-value="focusedDate" @focus-change="setFocused">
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
    <Description class="text-center">Focused: {{ focusedDate.toString() }}</Description>
    <div class="flex flex-wrap justify-center gap-2">
      <Button size="sm" variant="secondary" @press="() => setFocused(parseDate('2025-01-01'))">Go to Jan</Button>
      <Button size="sm" variant="secondary" @press="() => setFocused(parseDate('2025-06-15'))">Go to Jun</Button>
      <Button size="sm" variant="secondary" @press="() => setFocused(parseDate('2025-12-25'))">Go to Christmas</Button>
    </div>
  </div>
</template>
