<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, EmptyState, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";
import { ChevronsExpandVertical } from "../select/icons";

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
  <Autocomplete
    v-model="selectedKey"
    class="w-[256px]"
    placeholder="Select one"
    selection-mode="single"
  >
    <Label>State</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator class="size-3">
        <ChevronsExpandVertical />
      </Autocomplete.Indicator>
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
</template>
