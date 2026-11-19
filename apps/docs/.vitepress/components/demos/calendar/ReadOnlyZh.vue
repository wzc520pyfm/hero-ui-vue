<script setup lang="ts">
import { Calendar, Description, getLocalTimeZone, today } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar aria-label="活动日期" is-read-only :default-value="today(getLocalTimeZone())">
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
    <Description class="text-center">日历为只读</Description>
  </div>
</template>
