<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, EmptyState, Label, ListBox, SearchField, Surface, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selected = ref<string | null>(null);
const items = [
  { id: "florida", name: "Florida" },
  { id: "delaware", name: "Delaware" },
  { id: "california", name: "California" },
  { id: "texas", name: "Texas" },
  { id: "new-york", name: "New York" },
  { id: "washington", name: "Washington" },
];


</script>
<template>
  <Surface class="w-[380px] space-y-4 rounded-3xl p-6">
  <Autocomplete v-model="selected" full-width variant="secondary" placeholder="请选择一项">
    <Label>州</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="contains">
        <SearchField auto-focus aria-label="搜索州名" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="搜索州名…" />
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
  </Surface>
</template>
