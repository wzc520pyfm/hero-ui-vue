<script setup lang="ts">
import { ref } from "vue";
import { Calendar, CalendarDate, DateField, DatePicker, Label } from "@hero-ui-vue/vue";

const value = ref<CalendarDate | null>(new CalendarDate(2024, 6, 15));
</script>
<template>
  <div class="flex flex-col gap-3">
    <p class="text-sm">{{ value ? value.toString() : "none" }}</p>
    <DatePicker v-model="value" locale="en-US" :should-force-leading-zeros="true">
      <Label>Event date</Label>
      <DateField.Group>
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
        <Calendar locale="en-US" :default-focused-value="new CalendarDate(2024, 6, 15)">
          <Calendar.Header>
            <Calendar.Heading />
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
        </Calendar>
      </DatePicker.Popover>
    </DatePicker>
  </div>
</template>
