<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Label, ListBox, SearchField, Tag, TagGroup, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string[]>([]);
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
function onRemove(keys: Set<string | number>) {
  selected.value = selected.value.filter((key) => !keys.has(key));
}
</script>
<template>
  <Autocomplete
    v-model="selected"
    class="w-[256px]"
    placeholder="Select states"
    selection-mode="multiple"
  >
    <Label>States</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value>
        <template #default="{ defaultChildren, isPlaceholder, selectedItems }">
          <template v-if="isPlaceholder || selectedItems.length === 0">
            {{ defaultChildren }}
          </template>
          <TagGroup v-else size="sm" @remove="onRemove">
            <TagGroup.List>
              <Tag v-for="item in selectedItems" :id="item.key" :key="String(item.key)">
                {{ item.textValue }}
              </Tag>
            </TagGroup.List>
          </TagGroup>
        </template>
      </Autocomplete.Value>
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
        <SearchField auto-focus aria-label="Search options" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search..." />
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
</template>
