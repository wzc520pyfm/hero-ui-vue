<script setup lang="ts">
import { ref } from "vue";
import { Label, ListBox, RangeCalendar, Select } from "@hero-ui-vue/vue";

const weeks = ref(1);
const options = [
  { id: "1", name: "1 周" },
  { id: "2", name: "2 周" },
  { id: "3", name: "3 周" },
  { id: "4", name: "4 周" },
  { id: "5", name: "5 周" },
  { id: "6", name: "6 周" },
  { id: "8", name: "8 周" },
];

function onChange(value: string | number | string[] | null) {
  if (value != null && value !== "") weeks.value = Number(value);
}
</script>
<template>
  <div class="flex flex-col items-center gap-6">
    <Select class="w-40" :value="String(weeks)" @change="onChange">
      <Label>可见周数</Label>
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
    <RangeCalendar :key="weeks" aria-label="行程日期" :visible-duration="{ weeks }">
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
