<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref(["california", "texas"]);
const items = [
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "florida", name: "Florida" },
  { id: "new-york", name: "New York" },
  { id: "illinois", name: "Illinois" },
  { id: "pennsylvania", name: "Pennsylvania" },
];
function hasMatch(inputValue: string) {
  return items.some((item) => contains(item.name, inputValue));
}
</script>
<template>
  <div class="space-y-2">
    <Autocomplete
      v-model="selected"
      class="w-[256px]"
      placeholder="Select states"
      selection-mode="multiple"
    >
      <Label>States</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
          <SearchField auto-focus aria-label="Search states" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search states..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <ListBox.Item
              v-for="item in items"
              :id="item.id"
              :key="item.id"
              :text-value="item.name"
            >
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <div v-if="!hasMatch(inputValue)" class="empty-state" data-slot="empty-state">
              No results found
            </div>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
    <p class="text-sm text-muted">
      Selected: {{ selected.length > 0 ? selected.join(", ") : "None" }}
    </p>
  </div>
</template>
