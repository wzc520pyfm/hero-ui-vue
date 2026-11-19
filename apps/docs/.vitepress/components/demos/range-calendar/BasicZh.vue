<script setup lang="ts">
import { RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <RangeCalendar locale="en-US" aria-label="行程日期">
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
</template>
