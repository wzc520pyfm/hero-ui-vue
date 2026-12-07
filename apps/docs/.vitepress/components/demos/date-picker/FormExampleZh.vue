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
      <Label>预约日期</Label>
      <DateField.Group full-width>
        <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
        <DateField.Suffix>
          <DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <FieldError v-if="isInvalid">日期须为今天或将来。</FieldError>
      <Description v-else>请选择有效的预约日期。</Description>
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
    <Button class="w-full" :is-disabled="!value || isInvalid" :is-pending="isSubmitting" type="submit" variant="primary">{{ isSubmitting ? "提交中…" : "提交" }}</Button>
  </Form>
</template>
