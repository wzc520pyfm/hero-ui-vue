<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Button, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const isOpen = ref(false);
const items = [
  { id: "florida", name: "Florida" },
  { id: "delaware", name: "Delaware" },
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "new-york", name: "New York" },
  { id: "washington", name: "Washington" },
];
function hasMatch(inputValue: string) {
  return items.some((item) => contains(item.name, inputValue));
}
</script>
<template>
  <div class="space-y-4">
    <Autocomplete
      v-model:is-open="isOpen"
      class="w-[256px]"
      placeholder="Select one"
      selection-mode="single"
    >
      <Label>State</Label>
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
    <Button @press="isOpen = !isOpen">{{ isOpen ? "Close" : "Open" }} Autocomplete</Button>
    <p class="text-sm text-muted">Autocomplete is {{ isOpen ? "open" : "closed" }}</p>
  </div>
</template>
