<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  Calendar,
  DateField,
  DatePicker,
  Description,
  Label,
  getLocalTimeZone,
  today,
} from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue | null>(today(getLocalTimeZone()));

function setToday() {
  value.value = today(getLocalTimeZone());
}

function clear() {
  value.value = null;
}
</script>
<template>
  <div class="flex w-72 flex-col gap-4">
    <DatePicker v-model="value" name="date">
      <Label>日期</Label>
      <DateField.Group full-width>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger>
            <DatePicker.TriggerIndicator />
          </DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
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
    <Description>当前值：{{ value ? value.toString() : "（空）" }}</Description>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="setToday">设为今天</Button>
      <Button variant="tertiary" @press="clear">清空</Button>
    </div>
  </div>
</template>
