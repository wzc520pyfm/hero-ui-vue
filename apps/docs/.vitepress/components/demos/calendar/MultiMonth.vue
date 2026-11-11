<script setup lang="ts">
import { Calendar, CalendarDate } from "@hero-ui-vue/vue";
</script>
<template>
  <Calendar
    locale="en-US"
    :visible-duration="{ months: 2 }"
    :default-focused-value="new CalendarDate(2024, 6, 15)"
  >
    <Calendar.Header>
      <Calendar.Heading />
      <Calendar.NavButton slot="previous" />
      <Calendar.NavButton slot="next" />
    </Calendar.Header>
    <div class="flex gap-6">
      <div>
        <Calendar.Grid>
          <Calendar.GridHeader v-slot="{ day }">
            <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
          </Calendar.GridHeader>
          <Calendar.GridBody v-slot="{ date }">
            <Calendar.Cell :date="date" />
          </Calendar.GridBody>
        </Calendar.Grid>
      </div>
      <div>
        <Calendar.Heading :offset="{ months: 1 }" />
        <Calendar.Grid :offset="{ months: 1 }">
          <Calendar.GridHeader v-slot="{ day }">
            <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
          </Calendar.GridHeader>
          <Calendar.GridBody v-slot="{ date }">
            <Calendar.Cell :date="date" />
          </Calendar.GridBody>
        </Calendar.Grid>
      </div>
    </div>
  </Calendar>
</template>
