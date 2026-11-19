<script setup lang="ts">
import { ref } from "vue";
import { Calendar, Label, ListBox, Select } from "@hero-ui-vue/vue";

const weeks = ref(1);
const weekOptions = [
  { id: "1", name: "1 周" },
  { id: "2", name: "2 周" },
  { id: "3", name: "3 周" },
  { id: "4", name: "4 周" },
  { id: "5", name: "5 周" },
  { id: "6", name: "6 周" },
  { id: "8", name: "8 周" },
];

function onWeeks(value: string | number | string[] | null) {
  if (value != null && value !== "") weeks.value = Number(value);
}
</script>
<template>
  <div class="flex flex-col items-center gap-6">
    <Select class="w-40" :value="String(weeks)" @change="onWeeks">
      <Label>可见周数</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="option in weekOptions" :key="option.id" :id="option.id" :text-value="option.name">
            {{ option.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <Calendar aria-label="周视图" :visible-duration="{ weeks }">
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
