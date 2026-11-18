<script setup lang="ts">
import { Autocomplete, Description, EmptyState, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const currencies = [
  { code: "USD", id: "usd", name: "US Dollar", symbol: "$" },
  { code: "EUR", id: "eur", name: "Euro", symbol: "€" },
  { code: "GBP", id: "gbp", name: "British Pound", symbol: "£" },
  { code: "JPY", id: "jpy", name: "Japanese Yen", symbol: "¥" },
  { code: "CHF", id: "chf", name: "Swiss Franc", symbol: "₣" },
];

function currencyFor(key: unknown) {
  return currencies.find((currency) => currency.id === key);
}
</script>
<template>
  <Autocomplete
    class="w-[256px]"
    default-value="usd"
    placeholder="Select a currency"
    selection-mode="single"
  >
    <Label>Currency</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value>
        <template #default="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder || !currencyFor(state.selectedItems[0]?.key)">
            {{ defaultChildren }}
          </template>
          <span v-else class="flex min-w-0 items-center gap-1.5">
            <span class="font-medium">{{ currencyFor(state.selectedItems[0]?.key)!.symbol }}</span>
            <span>{{ currencyFor(state.selectedItems[0]?.key)!.code }}</span>
            <span class="truncate text-muted">{{ currencyFor(state.selectedItems[0]?.key)!.name }}</span>
          </span>
        </template>
      </Autocomplete.Value>
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="contains">
        <SearchField auto-focus aria-label="Search currencies" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search currencies..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>No results found</EmptyState>
          </template>
          <ListBox.Item
            v-for="currency in currencies"
            :id="currency.id"
            :key="currency.id"
            :text-value="`${currency.code} ${currency.name}`"
          >
            <div class="flex flex-col">
              <Label>{{ currency.code }}</Label>
              <Description>{{ currency.name }}</Description>
            </div>
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
