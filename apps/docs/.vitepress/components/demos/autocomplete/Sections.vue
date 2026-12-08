<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, EmptyState, Header, Label, ListBox, SearchField, Separator, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string | null>(null);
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
      <Autocomplete.Filter :filter="contains">
        <SearchField auto-focus aria-label="Search countries" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search countries..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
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
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
