<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Description, FieldError, Form, Label, TimeField, parseTime } from "@hero-ui-vue/vue";
import type { Time } from "@hero-ui-vue/vue";
import { ClockIcon } from "../gravity-icons";

const value = ref<Time | null>(null);
const isSubmitting = ref(false);
const minTime = parseTime("09:00");
const maxTime = parseTime("17:00");
const isInvalid = computed(() => value.value != null && (value.value.compare(minTime) < 0 || value.value.compare(maxTime) > 0));

function onChange(next: Time | null) {
  value.value = next;
}

function onSubmit(event: Event) {
  event.preventDefault();
  if (!value.value || isInvalid.value) return;
  isSubmitting.value = true;
  window.setTimeout(() => {
    value.value = null;
    isSubmitting.value = false;
  }, 1500);
}
</script>
<template>
  <Form class="flex w-[280px] flex-col gap-4" @submit="onSubmit">
    <TimeField is-required class="w-full" :is-invalid="isInvalid" :max-value="maxTime" :min-value="minTime" name="time" :value="value" @change="onChange">
      <Label>Appointment time</Label>
      <TimeField.Group>
        <TimeField.Prefix><ClockIcon class="size-4 text-muted" /></TimeField.Prefix>
        <TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input>
      </TimeField.Group>
      <FieldError v-if="isInvalid">Time must be between 9:00 AM and 5:00 PM</FieldError>
      <Description v-else>Enter a time between 9:00 AM and 5:00 PM</Description>
    </TimeField>
    <Button class="w-full" :is-disabled="!value || isInvalid" :is-pending="isSubmitting" type="submit" variant="primary">
      {{ isSubmitting ? "Submitting..." : "Submit" }}
    </Button>
  </Form>
</template>
