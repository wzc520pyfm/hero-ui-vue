<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string | null>(null);
const items = [
  { id: "dog", name: "Dog" },
  { id: "cat", name: "Cat" },
  { id: "bird", name: "Bird" },
  { id: "kangaroo", name: "Kangaroo" },
  { id: "elephant", name: "Elephant" },
  { id: "tiger", name: "Tiger" },
];

function hasMatch(inputValue: string, list: { name: string }[]) {
  return list.some((item) => contains(item.name, inputValue));
}

</script>
<template>
  <Autocomplete v-model="selected" class="w-[256px]" :disabled-keys="['cat', 'kangaroo']" placeholder="Select an animal">
    <Label>Animal</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
        <SearchField auto-focus aria-label="Search animals" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search animals..." />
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
    
  </Autocomplete>
</template>
