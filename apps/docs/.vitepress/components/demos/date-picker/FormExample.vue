<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Calendar, DateField, DatePicker, Description, FieldError, Form, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue | null>(null);
const isSubmitting = ref(false);
const currentDate = today(getLocalTimeZone());
const isInvalid = computed(() => value.value != null && value.value.compare(currentDate) < 0);

function onChange(next: DateValue | null) {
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
  <Form class="flex w-72 flex-col gap-3" @submit="onSubmit">
    <DatePicker is-required :is-invalid="isInvalid" :min-value="currentDate" name="appointmentDate" :value="value" @change="onChange">
      <Label>Appointment date</Label>
      <DateField.Group full-width>
        <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <FieldError v-if="isInvalid">Date must be today or in the future.</FieldError>
      <Description v-else>Choose a valid appointment date.</Description>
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
    <Button class="w-full" :is-disabled="!value || isInvalid" :is-pending="isSubmitting" type="submit" variant="primary">{{ isSubmitting ? "Submitting..." : "Submit" }}</Button>
  </Form>
</template>
