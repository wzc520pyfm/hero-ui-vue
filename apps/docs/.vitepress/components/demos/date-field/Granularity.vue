<script setup lang="ts">
import { computed, ref } from "vue";
import { DateField, Label, ListBox, Select, Tooltip, parseDate, parseZonedDateTime } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";
import { CircleQuestionIcon } from "../gravity-icons";

type Granularity = "day" | "hour" | "minute" | "second";
const granularity = ref<Granularity>("day");
const options = [
  { id: "day", label: "Day" },
  { id: "hour", label: "Hour" },
  { id: "minute", label: "Minute" },
  { id: "second", label: "Second" },
];
const defaultValue = computed<DateValue>(() =>
  granularity.value === "day"
    ? parseDate("2025-02-03")
    : parseZonedDateTime("2025-02-03T08:45:00[America/Los_Angeles]"),
);

function onGranularity(value: string | number | string[] | null) {
  if (value === "day" || value === "hour" || value === "minute" || value === "second") granularity.value = value;
}
</script>
<template>
  <div class="flex gap-4">
    <DateField class="w-[256px]" :default-value="defaultValue" :granularity="granularity" name="granularity-date">
      <Label>Appointment Date</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
    </DateField>
    <div class="flex flex-col gap-1">
      <div class="flex items-center gap-2">
        <Label>Granularity</Label>
        <Tooltip :delay="0">
          <Tooltip.Trigger aria-label="Granularity information">
            <CircleQuestionIcon class="size-4 text-muted" />
          </Tooltip.Trigger>
          <Tooltip.Content placement="bottom start">
            <p>Determines the smallest unit displayed in the date picker. By default, this is "day" for dates, and "minute" for times.</p>
          </Tooltip.Content>
        </Tooltip>
      </div>
      <Select class="w-[110px]" placeholder="Select granularity" :value="granularity" variant="secondary" @change="onGranularity">
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item v-for="option in options" :key="option.id" :id="option.id" :text-value="option.label">
              {{ option.label }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  </div>
</template>
