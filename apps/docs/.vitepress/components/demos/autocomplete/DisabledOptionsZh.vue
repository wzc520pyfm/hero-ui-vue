<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, EmptyState, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string | null>(null);
const items = [
  { id: "dog", name: "狗" },
  { id: "cat", name: "猫" },
  { id: "bird", name: "鸟" },
  { id: "kangaroo", name: "袋鼠" },
  { id: "elephant", name: "象" },
  { id: "tiger", name: "老虎" },
];
</script>
<template>
  <Autocomplete
    v-model="selected"
    class="w-[256px]"
    :disabled-keys="['cat', 'kangaroo']"
    placeholder="选择一种动物"
  >
    <Label>动物</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="contains">
        <SearchField auto-focus aria-label="搜索动物" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="搜索动物…" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>未找到结果</EmptyState>
          </template>
          <ListBox.Item
            v-for="item in items"
            :id="item.id"
            :key="item.id"
            :text-value="item.name"
          >
            {{ item.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
