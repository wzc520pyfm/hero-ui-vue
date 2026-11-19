<script setup lang="ts">
import { Calendar, parseDate } from "@hero-ui-vue/vue";
</script>
<template>
  <Calendar aria-label="Event date" :default-value="parseDate('2025-02-14')">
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
</template>
