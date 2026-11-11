<script setup lang="ts">
import { Autocomplete, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
</script>
<template>
  <Autocomplete class="w-56">
    <Label>Animal</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="contains">
        <SearchField aria-label="Filter">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search..." />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <ListBox.Item id="cat">Cat<ListBox.ItemIndicator /></ListBox.Item>
          <ListBox.Item id="dog">Dog<ListBox.ItemIndicator /></ListBox.Item>
          <ListBox.Item id="kangaroo">Kangaroo<ListBox.ItemIndicator /></ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
