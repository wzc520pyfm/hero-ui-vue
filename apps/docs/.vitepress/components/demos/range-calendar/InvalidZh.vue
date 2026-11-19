<script setup lang="ts">
import { ref } from "vue";
import { Description, RangeCalendar, getLocalTimeZone, today } from "@hero-ui-vue/vue";
import type { DateValue, RangeCalendarValue } from "@hero-ui-vue/vue";

type DateRange = { start: DateValue; end: DateValue };

const now = today(getLocalTimeZone());
const value = ref<DateRange>({
  end: now.add({ days: 14 }),
  start: now.add({ days: 6 }),
});

function onChange(next: RangeCalendarValue) {
  if (next) value.value = next;
}
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <RangeCalendar
      aria-label="行程日期"
      first-day-of-week="mon"
      :is-invalid="value.end.compare(value.start) > 7"
      :value="value"
      @change="onChange"
    >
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
    <p v-if="value.end.compare(value.start) > 7" class="text-sm text-danger">最长入住时间为 1 周</p>
    <Description v-else class="text-center">请选择最多 7 天的入住区间</Description>
  </div>
</template>
