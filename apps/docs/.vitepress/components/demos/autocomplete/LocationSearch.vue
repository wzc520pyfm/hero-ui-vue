<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import {
  Autocomplete,
  Description,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  useFilter,
} from "@hero-ui-vue/vue";

interface City {
  name: string;
  country: string;
}

const allCities: City[] = [
  { country: "USA", name: "New York" },
  { country: "USA", name: "Los Angeles" },
  { country: "USA", name: "Chicago" },
  { country: "UK", name: "London" },
  { country: "France", name: "Paris" },
  { country: "Japan", name: "Tokyo" },
  { country: "Australia", name: "Sydney" },
  { country: "Canada", name: "Toronto" },
  { country: "Germany", name: "Berlin" },
  { country: "Spain", name: "Madrid" },
];

const selectedKey = ref<string | null>(null);
const isLoading = ref(false);
const { contains } = useFilter({ sensitivity: "base" });
let pending = "";
let timer: ReturnType<typeof setTimeout> | undefined;

function customFilter(text: string, inputValue: string) {
  if (!inputValue) {
    pending = "";
    isLoading.value = false;
    return true;
  }
  if (pending !== inputValue) {
    pending = inputValue;
    isLoading.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (pending === inputValue) isLoading.value = false;
    }, 300);
  }
  return contains(text, inputValue);
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <Autocomplete
    v-model="selectedKey"
    class="w-[256px]"
    placeholder="Search for a city"
    selection-mode="single"
  >
    <Label>City</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="customFilter">
        <SearchField auto-focus aria-label="Search cities" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search cities..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>{{ isLoading ? "Searching..." : "No cities found" }}</EmptyState>
          </template>
          <ListBox.Item
            v-for="city in allCities"
            :id="city.name"
            :key="city.name"
            :text-value="city.name"
          >
            <div class="flex flex-col">
              <Label>{{ city.name }}</Label>
              <Description>{{ city.country }}</Description>
            </div>
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
