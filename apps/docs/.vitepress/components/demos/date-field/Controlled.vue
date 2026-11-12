<script setup lang="ts">
import { ref } from "vue";
import { CalendarDate, DateField, Label } from "@hero-ui-vue/vue";

const value = ref<CalendarDate | null>(new CalendarDate(2024, 6, 15));
</script>
<template>
  <div class="flex flex-col gap-3">
    <p class="text-sm">{{ value ? value.toString() : "none" }}</p>
    <DateField v-model="value" locale="en-US" :should-force-leading-zeros="true">
      <Label>Event date</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
    </DateField>
  </div>
</template>
