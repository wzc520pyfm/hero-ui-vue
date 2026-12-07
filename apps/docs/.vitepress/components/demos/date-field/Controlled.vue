<script setup lang="ts">
import { ref } from "vue";
import { Button, DateField, Description, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue | null>(null);

function setToday() {
  value.value = today(getLocalTimeZone());
}

function clear() {
  value.value = null;
}
</script>
<template>
  <div class="flex flex-col gap-4">
    <DateField v-model="value" class="w-[256px]" name="date">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <Description>Current value: {{ value ? value.toString() : "(empty)" }}</Description>
    </DateField>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="setToday">Set today</Button>
      <Button variant="tertiary" @press="clear">Clear</Button>
    </div>
  </div>
</template>
