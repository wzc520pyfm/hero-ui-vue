<script setup lang="ts">
import { Description, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const start = today(getLocalTimeZone());
const defaultValue = { start, end: start.add({ days: 4 }) };
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar is-read-only aria-label="Trip dates" :default-value="defaultValue">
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
    <Description class="text-center">Range calendar is read-only</Description>
  </div>
</template>
