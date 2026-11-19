<script setup lang="ts">
import { Calendar, DateField, DatePicker, I18nProvider, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";
</script>
<template>
  <I18nProvider locale="hi-IN-u-ca-indian">
    <DatePicker class="w-72" :default-value="today(getLocalTimeZone())" name="international-date">
      <Label>Event date</Label>
      <DateField.Group full-width>
        <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <DatePicker.Popover>
        <Calendar aria-label="Event date">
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
          <Calendar.YearPickerGrid>
            <Calendar.YearPickerGridBody v-slot="{ year }">
              <Calendar.YearPickerCell :year="year" />
            </Calendar.YearPickerGridBody>
          </Calendar.YearPickerGrid>
        </Calendar>
      </DatePicker.Popover>
    </DatePicker>
  </I18nProvider>
</template>
