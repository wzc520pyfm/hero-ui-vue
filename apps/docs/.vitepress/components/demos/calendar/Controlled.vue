<script setup lang="ts">
import { ref } from "vue";
import { Calendar, CalendarDate } from "@hero-ui-vue/vue";

const value = ref<CalendarDate | null>(new CalendarDate(2024, 6, 15));
</script>
<template>
  <div class="flex flex-col gap-3">
    <p class="text-sm">Selected: {{ value ? value.toString() : "none" }}</p>
    <Calendar v-model="value" locale="en-US" :default-focused-value="value ?? undefined">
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
  </div>
</template>
