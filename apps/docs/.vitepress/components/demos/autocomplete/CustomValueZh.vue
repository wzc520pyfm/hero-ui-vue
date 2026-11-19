<script setup lang="ts">
import { Autocomplete, Description, EmptyState, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const currencies = [
  { code: "USD", id: "usd", name: "美元", symbol: "$" },
  { code: "EUR", id: "eur", name: "欧元", symbol: "€" },
  { code: "GBP", id: "gbp", name: "英镑", symbol: "£" },
  { code: "JPY", id: "jpy", name: "日元", symbol: "¥" },
  { code: "CHF", id: "chf", name: "瑞士法郎", symbol: "₣" },
];

function currencyFor(key: unknown) {
  return currencies.find((currency) => currency.id === key);
}
</script>
<template>
  <Autocomplete
    class="w-[256px]"
    default-value="usd"
    placeholder="选择货币"
    selection-mode="single"
  >
    <Label>货币</Label>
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
        <SearchField auto-focus aria-label="搜索货币" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="搜索货币…" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>未找到结果</EmptyState>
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
