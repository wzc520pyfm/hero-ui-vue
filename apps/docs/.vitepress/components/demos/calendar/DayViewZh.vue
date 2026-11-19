<script setup lang="ts">
import { ref } from "vue";
import { Calendar, Label, ListBox, Select } from "@hero-ui-vue/vue";

const days = ref(5);
const dayOptions = [
  { id: "1", name: "1 天" },
  { id: "5", name: "5 天" },
  { id: "7", name: "7 天" },
  { id: "8", name: "8 天" },
  { id: "10", name: "10 天" },
  { id: "14", name: "14 天" },
  { id: "21", name: "21 天" },
];

function onDays(value: string | number | string[] | null) {
  if (value != null && value !== "") days.value = Number(value);
}
</script>
<template>
  <div class="flex flex-col items-center gap-6">
    <Select class="w-40" :value="String(days)" @change="onDays">
      <Label>可见天数</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="option in dayOptions" :key="option.id" :id="option.id" :text-value="option.name">
            {{ option.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <Calendar aria-label="日视图" :visible-duration="{ days }">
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
  </div>
</template>
