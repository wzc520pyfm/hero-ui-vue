<script setup lang="ts">
import { ref } from "vue";
import { Button, Calendar, Description, parseDate } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const focusedDate = ref<DateValue>(parseDate("2025-06-15"));

function setFocused(date: DateValue) {
  focusedDate.value = date;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar aria-label="Event date" :focused-value="focusedDate" @focus-change="setFocused">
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
    <Description class="text-center">Focused: {{ focusedDate.toString() }}</Description>
    <div class="flex flex-wrap justify-center gap-2">
      <Button size="sm" variant="secondary" @press="() => setFocused(parseDate('2025-01-01'))">Go to Jan</Button>
      <Button size="sm" variant="secondary" @press="() => setFocused(parseDate('2025-06-15'))">Go to Jun</Button>
      <Button size="sm" variant="secondary" @press="() => setFocused(parseDate('2025-12-25'))">Go to Christmas</Button>
    </div>
  </div>
</template>
