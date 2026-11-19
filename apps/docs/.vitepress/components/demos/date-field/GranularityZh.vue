<script setup lang="ts">
import { computed, ref } from "vue";
import { DateField, Label, ListBox, Select, Tooltip, parseDate, parseZonedDateTime } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";
import { CircleQuestionIcon } from "../gravity-icons";

type Granularity = "day" | "hour" | "minute" | "second";
const granularity = ref<Granularity>("day");
const options = [
  { id: "day", label: "日" },
  { id: "hour", label: "时" },
  { id: "minute", label: "分" },
  { id: "second", label: "秒" },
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
      <Label>预约日期</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
    </DateField>
    <div class="flex flex-col gap-1">
      <div class="flex items-center gap-2">
        <Label>粒度</Label>
        <Tooltip :delay="0">
          <Tooltip.Trigger aria-label="粒度说明">
            <CircleQuestionIcon class="size-4 text-muted" />
          </Tooltip.Trigger>
          <Tooltip.Content placement="bottom start">
            <p>决定日期选择器显示的最小单位。默认情况下，日期为「日」，时间为「分」。</p>
          </Tooltip.Content>
        </Tooltip>
      </div>
      <Select class="w-[110px]" placeholder="选择粒度" :value="granularity" variant="secondary" @change="onGranularity">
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
