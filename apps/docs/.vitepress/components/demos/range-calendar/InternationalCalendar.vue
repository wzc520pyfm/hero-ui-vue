<script setup lang="ts">
import { I18nProvider, RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <I18nProvider locale="hi-IN-u-ca-indian">
    <RangeCalendar aria-label="Trip dates">
      <RangeCalendar.Header>
        <RangeCalendar.YearPickerTrigger>
          <RangeCalendar.YearPickerTriggerHeading />
          <RangeCalendar.YearPickerTriggerIndicator />
        </RangeCalendar.YearPickerTrigger>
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
      <RangeCalendar.YearPickerGrid>
        <RangeCalendar.YearPickerGridBody v-slot="{ year }">
          <RangeCalendar.YearPickerCell :year="year" />
        </RangeCalendar.YearPickerGridBody>
      </RangeCalendar.YearPickerGrid>
    </RangeCalendar>
  </I18nProvider>
</template>
