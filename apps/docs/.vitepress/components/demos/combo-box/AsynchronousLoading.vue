<script setup lang="ts">
import { ComboBox, EmptyState, Input, Label, ListBox, Spinner, useAsyncList } from "@hero-ui-vue/vue";

interface Character {
  name: string;
}

const list = useAsyncList<Character>({
  async load({ cursor, filterText, signal }) {
    const nextCursor = cursor?.replace(/^http:\/\//i, "https://");
    const res = await fetch(nextCursor || `https://swapi.py4e.com/api/people/?search=${filterText}`, { signal });
    const json = await res.json();
    return {
      cursor: json.next ?? undefined,
      items: json.results,
    };
  },
});
</script>
<template>
  <ComboBox
    allows-empty-collection
    class="w-[256px]"
    :input-value="list.filterText"
    @input-change="list.setFilterText"
  >
    <Label>Pick a Character</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Star Wars characters..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
        <template #empty>
          <EmptyState />
        </template>
        <ListBox.Collection :items="list.items">
          <template #default="{ item }">
            <ListBox.Item :id="item.name" :text-value="item.name">
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </template>
        </ListBox.Collection>
        <ListBox.LoadMoreItem :is-loading="list.loadingState === 'loadingMore'" @load-more="list.loadMore">
          <div class="flex items-center justify-center gap-2 py-2">
            <Spinner size="sm" />
            <span class="text-sm text-muted">Loading more...</span>
          </div>
        </ListBox.LoadMoreItem>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
