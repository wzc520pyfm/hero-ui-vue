<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Header, Label, ListBox, SearchField, Separator, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string | null>(null);
const names = [
  "United States",
  "Canada",
  "Mexico",
  "United Kingdom",
  "France",
  "Germany",
  "Spain",
  "Italy",
  "Japan",
  "China",
  "India",
  "South Korea",
];

function hasMatch(inputValue: string) {
  return names.some((name) => contains(name, inputValue));
}
</script>
<template>
  <Autocomplete v-model="selected" class="w-[256px]" placeholder="Select a country" selection-mode="single">
    <Label>Country</Label>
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
          <ListBox.Section>
            <Header>North America</Header>
            <ListBox.Item id="usa" text-value="United States">United States<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="canada" text-value="Canada">Canada<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="mexico" text-value="Mexico">Mexico<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox.Section>
          <Separator />
          <ListBox.Section>
            <Header>Europe</Header>
            <ListBox.Item id="uk" text-value="United Kingdom">United Kingdom<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="france" text-value="France">France<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="germany" text-value="Germany">Germany<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="spain" text-value="Spain">Spain<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="italy" text-value="Italy">Italy<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox.Section>
          <Separator />
          <ListBox.Section>
            <Header>Asia</Header>
            <ListBox.Item id="japan" text-value="Japan">Japan<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="china" text-value="China">China<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="india" text-value="India">India<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="south-korea" text-value="South Korea">South Korea<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox.Section>
          <div v-if="!hasMatch(inputValue)" class="empty-state" data-slot="empty-state">No results found</div>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
