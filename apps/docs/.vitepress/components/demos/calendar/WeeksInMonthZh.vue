<script setup lang="ts">
import { Calendar, Description } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar aria-label="活动日期" :weeks-in-month="6">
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
    <Description class="text-center">每月固定显示 6 周，切换月份时避免布局跳动</Description>
  </div>
</template>
