<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Description, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string | null>(null);
const items = [
  { id: "florida", name: "Florida" },
  { id: "delaware", name: "Delaware" },
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "new-york", name: "New York" },
  { id: "washington", name: "Washington" },
];

function hasMatch(inputValue: string, list: { name: string }[]) {
  return list.some((item) => contains(item.name, inputValue));
}

</script>
<template>
  <Autocomplete v-model="selected" class="w-[256px]" placeholder="Select one">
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
          <div v-if="!hasMatch(inputValue, items)" class="empty-state" data-slot="empty-state">
            No results found
          </div>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
    <Description>Select your state of residence</Description>
  </Autocomplete>
</template>
