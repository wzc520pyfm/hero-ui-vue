<script setup lang="ts">
import { computed, ref } from "vue";
import { Calendar, DateField, DatePicker, FieldError, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue | null>(null);
const currentDate = today(getLocalTimeZone());
const isInvalid = computed(() => value.value != null && value.value.compare(currentDate) < 0);

function onChange(next: DateValue | null) {
  value.value = next;
}
</script>
<template>
  <DatePicker is-required class="w-72" :is-invalid="isInvalid" :min-value="currentDate" name="date" :value="value" @change="onChange">
    <Label>预约日期</Label>
    <DateField.Group full-width>
      <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <FieldError>日期须为今天或将来。</FieldError>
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
