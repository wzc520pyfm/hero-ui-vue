<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, DateField, DateRangePicker, Description, FieldError, Form, Label, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

type DateRange = { start: DateValue; end: DateValue };
const value = ref<DateRange | null>(null);
const isSubmitting = ref(false);
const currentDate = today(getLocalTimeZone());
const isInvalid = computed(() => value.value != null && (value.value.start.compare(currentDate) < 0 || value.value.end.compare(value.value.start) < 0));

function onChange(next: DateRange | null) {
  value.value = next;
}

function onSubmit(event: Event) {
  event.preventDefault();
  if (!value.value || isInvalid.value) return;
  isSubmitting.value = true;
  window.setTimeout(() => {
    value.value = null;
    isSubmitting.value = false;
  }, 1200);
}
</script>
<template>
  <Form class="flex w-80 flex-col gap-3" @submit="onSubmit">
    <DateRangePicker is-required end-name="tripEndDate" :is-invalid="isInvalid" :min-value="currentDate" start-name="tripStartDate" :value="value" @change="onChange">
      <Label>Trip dates</Label>
      <DateField.Group full-width>
        <DateField.Input v-slot="{ segment }" :slot="'start'">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
          <DateRangePicker.RangeSeparator />
          <DateField.Input v-slot="{ segment }" :slot="'end'">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
        <DateField.Suffix>
          <DateRangePicker.Trigger><DateRangePicker.TriggerIndicator /></DateRangePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <FieldError v-if="isInvalid">Please choose a valid range in the future.</FieldError>
      <Description v-else>Select your check-in and check-out dates.</Description>
      <DateRangePicker.Popover>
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
      </DateRangePicker.Popover>
    </DateRangePicker>
    <Button class="w-full" :is-disabled="!value || isInvalid" :is-pending="isSubmitting" type="submit">
      {{ isSubmitting ? "Submitting..." : "Submit" }}
    </Button>
  </Form>
</template>
