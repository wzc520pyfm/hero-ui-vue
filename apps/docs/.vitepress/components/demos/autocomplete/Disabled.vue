<script setup lang="ts">
import { Autocomplete, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });

const items = [
  { id: "florida", name: "Florida" },
  { id: "delaware", name: "Delaware" },
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "new-york", name: "New York" },
  { id: "washington", name: "Washington" },
];

const countries = [
  { id: "argentina", name: "Argentina" },
  { id: "venezuela", name: "Venezuela" },
  { id: "japan", name: "Japan" },
  { id: "france", name: "France" },
  { id: "italy", name: "Italy" },
  { id: "spain", name: "Spain" },
];

function hasMatch(inputValue: string, list: { name: string }[]) {
  return list.some((item) => contains(item.name, inputValue));
}
</script>
<template>
  <div class="flex flex-col gap-4">
    <Autocomplete
      is-disabled
      class="w-[256px]"
      default-value="california"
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
            <ListBox.Item v-for="item in items" :id="item.id" :key="item.id" :text-value="item.name">
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <div v-if="!hasMatch(inputValue, items)" class="empty-state" data-slot="empty-state">
              No results found
            </div>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
    <Autocomplete
      is-disabled
      class="w-[256px]"
      :default-value="['argentina', 'japan', 'france']"
      placeholder="Select countries"
      selection-mode="multiple"
    >
      <Label>Countries to Visit</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
          <SearchField auto-focus aria-label="Search countries" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search countries..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <ListBox.Item
              v-for="item in countries"
              :id="item.id"
              :key="item.id"
              :text-value="item.name"
            >
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <div v-if="!hasMatch(inputValue, countries)" class="empty-state" data-slot="empty-state">
              No results found
            </div>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  </div>
</template>
