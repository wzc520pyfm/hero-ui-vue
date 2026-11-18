<script setup lang="ts">
import { Autocomplete, EmptyState, Label, ListBox, SearchField, Spinner, useAsyncList } from "@hero-ui-vue/vue";

interface Character {
  name: string;
}

const list = useAsyncList<Character>({
  async load({ filterText, signal }) {
    const res = await fetch(`https://swapi.py4e.com/api/people/?search=${filterText ?? ""}`, {
      signal,
    });
    const json = await res.json();
    return { items: json.results ?? [] };
  },
});
</script>
<template>
  <Autocomplete
    allows-empty-collection
    class="w-[256px]"
    placeholder="Search..."
    selection-mode="single"
  >
    <Label>Search a Star Wars characters</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :input-value="list.filterText" @input-change="list.setFilterText">
        <SearchField
          auto-focus
          aria-label="Search characters"
          class="sticky top-0 z-10"
          name="search"
          variant="secondary"
        >
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search characters..." />
            <Spinner
              size="sm"
              :class="[
                'absolute end-2 top-1/2 -translate-y-1/2',
                list.isLoading ? '' : 'pointer-events-none opacity-0',
              ]"
            />
            <SearchField.ClearButton :class="list.isLoading ? 'pointer-events-none opacity-0' : ''" />
          </SearchField.Group>
        </SearchField>
        <ListBox class="max-h-[420px] overflow-y-auto" :items="list.items">
          <template #empty>
            <EmptyState>No results found</EmptyState>
          </template>
          <template #default="{ item }">
            <ListBox.Item :id="item.name" :text-value="item.name">
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </template>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
