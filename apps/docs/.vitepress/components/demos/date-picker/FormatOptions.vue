<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Calendar,
  DateField,
  DatePicker,
  Label,
  ListBox,
  Select,
  Switch,
  TimeField,
  getLocalTimeZone,
  parseDate,
  parseZonedDateTime,
} from "@hero-ui-vue/vue";
import type { DateValue, TimeValue } from "@hero-ui-vue/vue";

type Granularity = "day" | "hour" | "minute" | "second";
type HourCycle = 12 | 24;
const granularityOptions: { label: string; value: Granularity }[] = [
  { label: "Day", value: "day" },
  { label: "Hour", value: "hour" },
  { label: "Minute", value: "minute" },
  { label: "Second", value: "second" },
];
const hourCycleOptions: { label: string; value: HourCycle }[] = [
  { label: "12-hour", value: 12 },
  { label: "24-hour", value: 24 },
];

const granularity = ref<Granularity>("minute");
const hourCycle = ref<HourCycle>(12);
const hideTimeZone = ref(false);
const shouldForceLeadingZeros = ref(false);
const timeGranularity = computed(() => (granularity.value === "day" ? undefined : granularity.value));
const defaultValue = computed<DateValue>(() => {
  const localTimeZone = getLocalTimeZone();
  if (granularity.value === "day") return parseDate("2026-02-03");
  return parseZonedDateTime(`2026-02-03T08:45:00[${localTimeZone}]`);
});

function onGranularity(value: string | number | (string | number)[] | null) {
  if (value === "day" || value === "hour" || value === "minute" || value === "second") granularity.value = value;
}

function onHourCycle(value: string | number | (string | number)[] | null) {
  const next = Number(value);
  if (next === 12 || next === 24) hourCycle.value = next;
}

function onTimeChange(state: { setTimeValue: (value: TimeValue | null) => void }, value: TimeValue | null) {
  state.setTimeValue(value);
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <DatePicker
      :key="granularity"
      class="w-fit min-w-72"
      :default-value="defaultValue"
      :granularity="granularity"
      :hide-time-zone="hideTimeZone"
      :hour-cycle="hourCycle"
      name="date"
      :should-force-leading-zeros="shouldForceLeadingZeros"
    >
      <template #default="{ state }">
        <Label>Date and time</Label>
        <DateField.Group full-width>
          <DateField.Input v-slot="{ segment }">
            <DateField.Segment :segment="segment" />
          </DateField.Input>
          <DateField.Suffix>
            <DatePicker.Trigger>
              <DatePicker.TriggerIndicator />
            </DatePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>
        <DatePicker.Popover class="flex flex-col gap-3">
          <Calendar aria-label="Event date">
            <Calendar.Header>
              <Calendar.YearPickerTrigger>
                <Calendar.YearPickerTriggerHeading />
                <Calendar.YearPickerTriggerIndicator />
              </Calendar.YearPickerTrigger>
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
            <Calendar.YearPickerGrid>
              <Calendar.YearPickerGridBody v-slot="{ year }">
                <Calendar.YearPickerCell :year="year" />
              </Calendar.YearPickerGridBody>
            </Calendar.YearPickerGrid>
          </Calendar>
          <div v-if="timeGranularity" class="flex items-center justify-between">
            <Label>Time</Label>
            <TimeField
              aria-label="Time"
              :granularity="timeGranularity"
              :hide-time-zone="hideTimeZone"
              :hour-cycle="hourCycle"
              name="time"
              :should-force-leading-zeros="shouldForceLeadingZeros"
              :value="state.timeValue"
              @change="onTimeChange(state, $event)"
            >
              <TimeField.Group variant="secondary">
                <TimeField.Input v-slot="{ segment }">
                  <TimeField.Segment :segment="segment" />
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>
          </div>
        </DatePicker.Popover>
      </template>
    </DatePicker>

    <div class="flex flex-wrap gap-4">
      <div class="flex flex-col gap-1">
        <Select class="w-[120px]" :value="granularity" variant="secondary" @change="onGranularity">
          <Label>Granularity</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item
                v-for="option in granularityOptions"
                :id="option.value"
                :key="option.value"
                :text-value="option.label"
              >
                {{ option.label }}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

      <div class="flex flex-col gap-1">
        <Select class="w-[120px]" :value="hourCycle" variant="secondary" @change="onHourCycle">
          <Label>Hour cycle</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item
                v-for="option in hourCycleOptions"
                :id="option.value"
                :key="option.value"
                :text-value="option.label"
              >
                {{ option.label }}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
    </div>

    <div class="flex min-w-80 flex-col gap-2">
      <Switch v-model:is-selected="hideTimeZone">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Hide timezone
        </Switch.Content>
      </Switch>
      <Switch v-model:is-selected="shouldForceLeadingZeros">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Force leading zeros
        </Switch.Content>
      </Switch>
    </div>
  </div>
</template>
