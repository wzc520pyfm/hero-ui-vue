<script setup lang="ts">
import { computed, ref } from "vue";
import { Label, ListBox, Select } from "@hero-ui-vue/vue";

const states = [
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "florida", name: "Florida" },
  { id: "new-york", name: "New York" },
  { id: "illinois", name: "Illinois" },
  { id: "pennsylvania", name: "Pennsylvania" },
];
const state = ref<string | null>("california");
const selectedState = computed(() => states.find((item) => item.id === state.value));
</script>
<template>
  <div class="space-y-2">
    <Select v-model="state" class="w-[256px]" placeholder="Select a state">
      <Label>State (controlled)</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="item in states" :id="item.id" :key="item.id" :text-value="item.name">
            {{ item.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <p class="text-sm text-muted">Selected: {{ selectedState?.name || "None" }}</p>
  </div>
</template>
