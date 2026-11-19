<script setup lang="ts">
import { ref } from "vue";
import { Label, ListBox, RangeCalendar, Select } from "@hero-ui-vue/vue";

const days = ref(5);
const options = [
  { id: "1", name: "1 天" },
  { id: "5", name: "5 天" },
  { id: "7", name: "7 天" },
  { id: "8", name: "8 天" },
  { id: "10", name: "10 天" },
  { id: "14", name: "14 天" },
  { id: "21", name: "21 天" },
];

function onChange(value: string | number | string[] | null) {
  if (value != null && value !== "") days.value = Number(value);
}
</script>
<template>
  <div class="flex flex-col items-center gap-6">
    <Select class="w-40" :value="String(days)" @change="onChange">
      <Label>可见天数</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="option in options" :key="option.id" :id="option.id" :text-value="option.name">
            {{ option.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <RangeCalendar :key="days" aria-label="行程日期" :visible-duration="{ days }">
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
  </div>
</template>
