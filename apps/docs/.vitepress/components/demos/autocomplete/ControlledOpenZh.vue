<script setup lang="ts">
import { ref } from "vue";
import { Autocomplete, Button, EmptyState, Label, ListBox, SearchField, useFilter } from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const isOpen = ref(false);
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
  <div class="space-y-4">
    <Autocomplete
      v-model:is-open="isOpen"
      class="w-[256px]"
      placeholder="请选择一项"
      selection-mode="single"
    >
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
    <Button @press="isOpen = !isOpen">{{ isOpen ? "关闭" : "打开" }} 自动完成</Button>
    <p class="text-sm text-muted">自动完成处于{{ isOpen ? "打开" : "关闭" }}状态</p>
  </div>
</template>
