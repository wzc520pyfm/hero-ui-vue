<script setup lang="ts">
import { Label, ListBox, Select, Spinner, useAsyncList } from "@hero-ui-vue/vue";

interface Pokemon {
  name: string;
}

const list = useAsyncList<Pokemon>({
  async load({ cursor, signal }) {
    const res = await fetch(cursor || "https://pokeapi.co/api/v2/pokemon", { signal });
    const json = await res.json();
    return {
      cursor: json.next ?? undefined,
      items: json.results,
    };
  },
});
</script>
<template>
  <Select class="w-[256px]" placeholder="Select a Pokemon">
    <Label>Pick a Pokemon</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Collection :items="list.items">
          <template #default="{ item }">
            <ListBox.Item :id="item.name" :text-value="item.name">
              {{ item.name }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </template>
        </ListBox.Collection>
        <ListBox.LoadMoreItem
          :is-loading="list.loadingState === 'loadingMore'"
          @load-more="list.loadMore"
        >
          <div class="flex items-center justify-center gap-2 py-2">
            <Spinner size="sm" />
            <span class="text-sm text-muted">Loading more...</span>
          </div>
        </ListBox.LoadMoreItem>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
