<script setup lang="ts">
import { Description, RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar aria-label="行程日期" :weeks-in-month="6">
    <RangeCalendar.Header>
      <RangeCalendar.Heading />
      <RangeCalendar.NavButton slot="previous" />
      <RangeCalendar.NavButton slot="next" />
    </RangeCalendar.Header>
    <RangeCalendar.Grid>
      <RangeCalendar.GridHeader v-slot="{ day }">
        <RangeCalendar.HeaderCell>{{ day }}</RangeCalendar.HeaderCell>
      </RangeCalendar.GridHeader>
      <RangeCalendar.GridBody v-slot="{ date }">
        <RangeCalendar.Cell :date="date" />
      </RangeCalendar.GridBody>
    </RangeCalendar.Grid>
    </RangeCalendar>
    <Description class="text-center">每月固定显示 6 周，切换月份时避免布局跳动</Description>
  </div>
</template>
