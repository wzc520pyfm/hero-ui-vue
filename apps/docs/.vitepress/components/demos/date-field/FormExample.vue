<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, DateField, Description, FieldError, Form, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";
import { CalendarIcon } from "./icons";

const value = ref<DateValue | null>(null);
const isSubmitting = ref(false);
const todayDate = today(getLocalTimeZone());
const isInvalid = computed(() => value.value !== null && value.value.compare(todayDate) < 0);

function onSubmit(event: Event) {
  event.preventDefault();
  if (!value.value || isInvalid.value) return;
  isSubmitting.value = true;
  window.setTimeout(() => {
    console.log("Date submitted:", { date: value.value });
    value.value = null;
    isSubmitting.value = false;
  }, 1500);
}
</script>
<template>
  <Form class="flex w-[280px] flex-col gap-4" @submit="onSubmit">
    <DateField
      v-model="value"
      is-required
      class="w-full"
      :is-invalid="isInvalid"
      :min-value="todayDate"
      name="date"
    >
      <Label>Appointment date</Label>
      <DateField.Group>
        <DateField.Prefix>
          <CalendarIcon class="size-4 text-muted" />
        </DateField.Prefix>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <FieldError v-if="isInvalid">Date must be today or in the future</FieldError>
      <Description v-else>Enter a date from today onwards</Description>
    </DateField>
    <Button class="w-full" :is-disabled="!value || isInvalid" :is-pending="isSubmitting" type="submit" variant="primary">
      {{ isSubmitting ? "Submitting..." : "Submit" }}
    </Button>
  </Form>
</template>
