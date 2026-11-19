<script setup lang="ts">
import { Calendar, Description, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const minDate = today(getLocalTimeZone());
const maxDate = minDate.add({ months: 3 });
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar aria-label="Appointment date" :max-value="maxDate" :min-value="minDate">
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
    <Description class="text-center">Select a date between today and {{ maxDate.toString() }}</Description>
  </div>
</template>
