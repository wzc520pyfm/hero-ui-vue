<script setup lang="ts">
import { Calendar, DateField, DatePicker, Description, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const value = today(getLocalTimeZone());
</script>
<template>
  <DatePicker is-disabled class="w-72" name="date" :value="value">
    <Label>日期</Label>
    <DateField.Group full-width>
      <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <Description>该日期选择器已禁用。</Description>
    <DatePicker.Popover>
      <Calendar aria-label="活动日期">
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
</template>
