<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  ButtonGroup,
  Calendar,
  Description,
  getLocalTimeZone,
  parseDate,
  startOfMonth,
  startOfWeek,
  today,
  useLocale,
} from "@hero-ui-vue/vue";
import type { CalendarDate } from "@hero-ui-vue/vue";

const value = ref<CalendarDate | null>(null);
const focusedDate = ref<CalendarDate>(parseDate("2025-12-25"));
const { locale } = useLocale();

function setToday() {
  const todayDate = today(getLocalTimeZone());
  value.value = todayDate;
  focusedDate.value = todayDate;
}

function setWeek() {
  const nextWeekStart = startOfWeek(today(getLocalTimeZone()), locale.value);
  value.value = nextWeekStart;
  focusedDate.value = nextWeekStart;
}

function setMonth() {
  const nextMonthStart = startOfMonth(today(getLocalTimeZone()));
  value.value = nextMonthStart;
  focusedDate.value = nextMonthStart;
}

function setChristmas() {
  const christmasDate = parseDate("2025-12-25");
  value.value = christmasDate;
  focusedDate.value = christmasDate;
}

function clear() {
  value.value = null;
}

function onFocusChange(date: CalendarDate) {
  focusedDate.value = date;
}

function onChange(v: CalendarDate | CalendarDate[] | null) {
  value.value = Array.isArray(v) ? (v[0] ?? null) : v;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <ButtonGroup full-width size="sm" variant="tertiary">
      <Button @press="setToday">今天</Button>
      <Button @press="setWeek">本周</Button>
      <Button @press="setMonth">本月</Button>
    </ButtonGroup>

    <Calendar
      aria-label="活动日期"
      :focused-value="focusedDate"
      :value="value"
      @change="onChange"
      @focus-change="onFocusChange"
    >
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

    <Description class="text-center">已选日期：{{ value ? value.toString() : "（未选）" }}</Description>

    <div class="flex gap-2">
      <Button size="sm" variant="secondary" @press="setToday">设为今天</Button>
      <Button size="sm" variant="secondary" @press="setChristmas">设为圣诞节</Button>
      <Button size="sm" variant="tertiary" @press="clear">清空</Button>
    </div>
  </div>
</template>
