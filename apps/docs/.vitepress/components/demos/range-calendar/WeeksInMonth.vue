<script setup lang="ts">
import { Description, RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar aria-label="Trip dates" :weeks-in-month="6">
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
    <Description class="text-center">Always shows 6 weeks per month to avoid layout shift when navigating</Description>
  </div>
</template>
