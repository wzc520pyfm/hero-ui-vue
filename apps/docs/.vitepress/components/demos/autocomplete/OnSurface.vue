<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, EmptyState, Label, ListBox, SearchField, Surface, useFilter } from "@hero-ui-vue/vue";

const selectedKey = ref<string | null>(null);
const { contains } = useFilter({ sensitivity: "base" });
const items = [
  { id: "florida", name: "Florida" },
  { id: "delaware", name: "Delaware" },
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "new-york", name: "New York" },
  { id: "washington", name: "Washington" },
];
</script>
<template>
  <Surface class="w-[320px] rounded-3xl p-6">
    <Autocomplete
      v-model="selectedKey"
      class="w-full"
      placeholder="Select one"
      selection-mode="single"
      variant="secondary"
    >
      <Label>State</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter :filter="contains">
          <SearchField auto-focus aria-label="Search states" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search states..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
            <ListBox.Item v-for="item in items" :id="item.id" :key="item.id" :text-value="item.name">
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  </Surface>
</template>
