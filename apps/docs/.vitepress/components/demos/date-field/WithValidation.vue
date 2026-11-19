<script setup lang="ts">
import { computed, ref } from "vue";
import { DateField, Description, FieldError, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue | null>(null);
const todayDate = today(getLocalTimeZone());
const isInvalid = computed(() => value.value !== null && value.value.compare(todayDate) < 0);
</script>
<template>
  <div class="flex flex-col gap-4">
    <DateField
      v-model="value"
      is-required
      class="w-[256px]"
      :is-invalid="isInvalid"
      :min-value="todayDate"
      name="date"
    >
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <FieldError v-if="isInvalid">Date must be today or in the future</FieldError>
      <Description v-else>Enter a date from today onwards</Description>
    </DateField>
  </div>
</template>
