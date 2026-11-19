<script setup lang="ts">
import { Description, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const minDate = today(getLocalTimeZone());
const maxDate = minDate.add({ months: 3 });
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar aria-label="Trip dates" :max-value="maxDate" :min-value="minDate">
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
    <Description class="text-center">Select dates between today and {{ maxDate.toString() }}</Description>
  </div>
</template>
