<script setup lang="ts">
import { computed, ref } from "vue";
import { Autocomplete, EmptyState, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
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
    <Autocomplete v-model="state" class="w-[256px]" placeholder="选择一个州" selection-mode="single">
      <Label>州（受控）</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter :filter="contains">
          <SearchField auto-focus aria-label="搜索州名" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="搜索州名…" />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <template #empty>
              <EmptyState>未找到结果</EmptyState>
            </template>
            <ListBox.Item
              v-for="item in states"
              :id="item.id"
              :key="item.id"
              :text-value="item.name"
            >
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
        </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
    <p class="text-sm text-muted">已选： {{ selectedState?.name || "无" }}</p>
  </div>
</template>
