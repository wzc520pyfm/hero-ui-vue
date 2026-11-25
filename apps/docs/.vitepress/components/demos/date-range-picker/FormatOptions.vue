<script setup lang="ts">
import { computed, ref } from "vue";
import {
  DateField,
  DateFormatter,
  DateRangePicker,
  Label,
  ListBox,
  RangeCalendar,
  Select,
  Separator,
  Switch,
  TimeField,
  getLocalTimeZone,
  parseDate,
  parseZonedDateTime,
  useLocale,
} from "@hero-ui-vue/vue";
import type { DateValue, TimeValue } from "@hero-ui-vue/vue";

type Granularity = "day" | "hour" | "minute" | "second";
type HourCycle = 12 | 24;
type DateRange = { start: DateValue; end: DateValue };
type RangeTimeState = {
  value: DateRange | null;
  timeRange: { start: TimeValue | null; end: TimeValue | null } | null;
  setTimeRange: (value: { start: TimeValue | null; end: TimeValue | null }) => void;
};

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
const { locale } = useLocale();
const timeGranularity = computed(() => (granularity.value === "day" ? undefined : granularity.value));
const showTimeField = computed(() => !!timeGranularity.value);
const defaultValue = computed<DateRange>(() => {
  const localTimeZone = getLocalTimeZone();
  if (granularity.value === "day") {
    return {
      end: parseDate("2025-02-10"),
      start: parseDate("2025-02-03"),
    };
  }
  return {
    end: parseZonedDateTime(`2026-02-10T18:45:00[${localTimeZone}]`),
    start: parseZonedDateTime(`2026-02-03T08:45:00[${localTimeZone}]`),
  };
});

function formatDate(date: DateRange) {
  const localTimeZone = getLocalTimeZone();
  const dateFormatter = new DateFormatter(locale.value, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return dateFormatter.formatRange(date.start.toDate(localTimeZone), date.end.toDate(localTimeZone));
}

function onGranularity(value: string | number | (string | number)[] | null) {
  if (value === "day" || value === "hour" || value === "minute" || value === "second") granularity.value = value;
}

function onHourCycle(value: string | number | (string | number)[] | null) {
  const next = Number(value);
  if (next === 12 || next === 24) hourCycle.value = next;
}

function onStartTime(state: RangeTimeState, value: TimeValue | null) {
  state.setTimeRange({
    end: state.timeRange?.end as TimeValue,
    start: value as TimeValue,
  });
}

function onEndTime(state: RangeTimeState, value: TimeValue | null) {
  state.setTimeRange({
    end: value as TimeValue,
    start: state.timeRange?.start as TimeValue,
  });
}
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <DateRangePicker
      :key="granularity"
      class="w-max min-w-80"
      :default-value="defaultValue"
      end-name="endDate"
      :granularity="granularity"
      :hide-time-zone="hideTimeZone"
      :hour-cycle="hourCycle"
      :should-force-leading-zeros="shouldForceLeadingZeros"
      start-name="startDate"
    >
      <template #default="{ state }">
        <Label>Date range</Label>
        <DateField.Group>
          <DateField.InputContainer>
            <DateField.Input v-slot="{ segment }" :slot="'start'">
              <DateField.Segment :segment="segment" />
            </DateField.Input>
            <DateRangePicker.RangeSeparator />
            <DateField.Input v-slot="{ segment }" :slot="'end'">
              <DateField.Segment :segment="segment" />
            </DateField.Input>
          </DateField.InputContainer>
          <DateField.Suffix>
            <DateRangePicker.Trigger>
              <DateRangePicker.TriggerIndicator />
            </DateRangePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>
        <DateRangePicker.Popover class="flex w-full max-w-63 flex-col gap-3">
          <RangeCalendar aria-label="Trip dates" class="w-full">
            <RangeCalendar.Header>
              <RangeCalendar.YearPickerTrigger>
                <RangeCalendar.YearPickerTriggerHeading />
                <RangeCalendar.YearPickerTriggerIndicator />
              </RangeCalendar.YearPickerTrigger>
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
            <RangeCalendar.YearPickerGrid>
              <RangeCalendar.YearPickerGridBody v-slot="{ year }">
                <RangeCalendar.YearPickerCell :year="year" />
              </RangeCalendar.YearPickerGridBody>
            </RangeCalendar.YearPickerGrid>
          </RangeCalendar>
          <div v-if="showTimeField" class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <Label>Start Time</Label>
              <TimeField
                aria-label="Start Time"
                :granularity="timeGranularity"
                :hide-time-zone="hideTimeZone"
                :hour-cycle="hourCycle"
                name="startTime"
                :should-force-leading-zeros="shouldForceLeadingZeros"
                :value="state.timeRange?.start ?? null"
                @change="onStartTime(state, $event)"
              >
                <TimeField.Group variant="secondary">
                  <TimeField.Input v-slot="{ segment }">
                    <TimeField.Segment :segment="segment" />
                  </TimeField.Input>
                </TimeField.Group>
              </TimeField>
            </div>
            <div class="flex items-center justify-between">
              <Label>End Time</Label>
              <TimeField
                aria-label="End Time"
                :granularity="timeGranularity"
                :hide-time-zone="hideTimeZone"
                :hour-cycle="hourCycle"
                name="endTime"
                :should-force-leading-zeros="shouldForceLeadingZeros"
                :value="state.timeRange?.end ?? null"
                @change="onEndTime(state, $event)"
              >
                <TimeField.Group variant="secondary">
                  <TimeField.Input v-slot="{ segment }">
                    <TimeField.Segment :segment="segment" />
                  </TimeField.Input>
                </TimeField.Group>
              </TimeField>
            </div>
          </div>
          <span class="mt-1 text-xs text-muted">
            Selected:
            {{
              state.value && state.value.start && state.value.end
                ? formatDate({ end: state.value.end, start: state.value.start })
                : "No date selected"
            }}
          </span>
        </DateRangePicker.Popover>
      </template>
    </DateRangePicker>

    <Separator class="my-5" />

    <Label class="text-xs font-medium text-muted">Format Options</Label>

    <div class="flex flex-wrap gap-4">
      <div class="flex flex-col gap-1">
        <Select class="w-[120px]" name="granularity" :value="granularity" variant="secondary" @change="onGranularity">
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

    <div class="flex min-w-[529px] flex-col gap-2">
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
