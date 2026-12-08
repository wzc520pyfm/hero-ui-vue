<script setup lang="ts">
import { computed, ref } from "vue";
import { Label, ListBox, NumberField, ProgressBar, Select, Separator } from "@hero-ui-vue/vue";

const formatStyleOptions = [
  { label: "Currency", value: "currency" },
  { label: "Percent", value: "percent" },
  { label: "Decimal", value: "decimal" },
  { label: "Unit", value: "unit" },
] as const;

const formatOptionsMap: Record<string, Intl.NumberFormatOptions> = {
  currency: { currency: "USD", style: "currency" },
  decimal: { style: "decimal" },
  percent: { style: "percent" },
  unit: { style: "unit", unit: "mile" },
};

const value = ref(750);
const minValue = ref(0);
const maxValue = ref(1000);
const format = ref("percent");

const formatOptions = computed(() => formatOptionsMap[format.value]);

function onValueChange(v: number | undefined) {
  if (v === undefined) return;
  value.value = v;
}

function onMinValueChange(v: number | undefined) {
  if (v === undefined) return;
  minValue.value = v;
  if (value.value < v) value.value = v;
}

function onMaxValueChange(v: number | undefined) {
  if (v === undefined) return;
  maxValue.value = v;
  if (value.value > v) value.value = v;
}
</script>

<template>
  <div class="flex w-full flex-col gap-6 md:flex-row md:items-center md:gap-10">
    <div class="flex w-full max-w-md flex-1 justify-center">
      <ProgressBar
        aria-label="Revenue"
        class="w-full max-w-52"
        :format-options="formatOptions"
        :max-value="maxValue"
        :min-value="minValue"
        :value="value"
      >
        <Label>Progress</Label>
        <ProgressBar.Output />
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
    </div>

    <Separator class="md:hidden" />
    <Separator class="hidden md:block" orientation="vertical" />

    <div class="flex max-w-52 flex-col gap-3">
      <Label class="text-xs font-medium text-muted">Options</Label>

      <NumberField
        :model-value="value"
        :max-value="maxValue"
        :min-value="minValue"
        variant="secondary"
        @update:model-value="onValueChange"
      >
        <Label>Value</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>

      <NumberField
        :model-value="minValue"
        :max-value="maxValue - 1"
        :min-value="0"
        variant="secondary"
        @update:model-value="onMinValueChange"
      >
        <Label>Min Value</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>

      <NumberField
        :model-value="maxValue"
        :max-value="2000"
        :min-value="minValue + 1"
        variant="secondary"
        @update:model-value="onMaxValueChange"
      >
        <Label>Max Value</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>

      <Select v-model="format" variant="secondary">
        <Label>Format</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item
              v-for="option in formatStyleOptions"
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
</template>
