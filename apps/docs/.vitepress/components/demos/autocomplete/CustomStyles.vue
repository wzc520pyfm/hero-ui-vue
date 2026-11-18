<script setup lang="ts">
import { ref } from "vue";
import type { Key } from "@hero-ui-vue/vue";
import {
  Autocomplete,
  Description,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  Tag,
  TagGroup,
  useFilter,
} from "@hero-ui-vue/vue";

const { contains } = useFilter({ sensitivity: "base" });
const selectedKeys = ref<Key[]>([]);
const teammates = [
  { id: "sarah", name: "Sarah Chen", role: "Product Design" },
  { id: "marcus", name: "Marcus Lee", role: "Engineering" },
  { id: "priya", name: "Priya Patel", role: "Data Science" },
  { id: "jordan", name: "Jordan Kim", role: "Customer Success" },
  { id: "alex", name: "Alex Rivera", role: "Marketing" },
];

function onRemoveTags(keys: Set<Key>) {
  selectedKeys.value = selectedKeys.value.filter((key) => !keys.has(key));
}

function teammateFor(key: Key) {
  return teammates.find((member) => member.id === key);
}
</script>
<template>
  <div class="w-full max-w-sm pt-6">
    <Autocomplete
      v-model="selectedKeys"
      class="w-full gap-1.5"
      placeholder="Search teammates..."
      selection-mode="multiple"
    >
      <Label class="font-medium text-foreground">Assignees</Label>
      <Description>People who will be notified when this task updates.</Description>
      <Autocomplete.Trigger
        class="rounded-xl border border-border/80 bg-surface shadow-sm ring-1 ring-accent/5 transition-[box-shadow,border-color] focus-within:border-accent/25 focus-within:ring-2 focus-within:ring-accent/15 dark:border-border/90 dark:bg-surface dark:ring-accent/10 dark:focus-within:border-accent/35"
      >
        <Autocomplete.Value>
          <template #default="{ defaultChildren, isPlaceholder, state }">
            <template v-if="isPlaceholder || state.selectedItems.length === 0">
              {{ defaultChildren }}
            </template>
            <TagGroup v-else size="sm" @remove="onRemoveTags">
              <TagGroup.List>
                <template v-for="item in state.selectedItems" :key="item.key">
                  <Tag
                    v-if="teammateFor(item.key)"
                    :id="String(item.key)"
                    class="border border-accent/15 bg-accent/8 text-foreground dark:border-accent/25 dark:bg-accent/12"
                  >
                    {{ teammateFor(item.key)!.name }}
                  </Tag>
                </template>
              </TagGroup.List>
            </TagGroup>
          </template>
        </Autocomplete.Value>
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover
        class="overflow-hidden rounded-xl border border-border/80 bg-surface shadow-xl ring-1 ring-black/3 dark:border-border/90 dark:bg-surface dark:ring-white/5"
      >
        <Autocomplete.Filter :filter="contains">
          <SearchField auto-focus aria-label="Search by name or role" name="search" variant="secondary">
            <SearchField.Group class="border-b border-separator bg-surface-secondary/50">
              <SearchField.SearchIcon class="text-muted" />
              <SearchField.Input placeholder="Search by name or role..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox class="p-1.5">
            <template #empty>
              <EmptyState>No teammates found</EmptyState>
            </template>
            <ListBox.Item
              v-for="teammate in teammates"
              :id="teammate.id"
              :key="teammate.id"
              class="rounded-lg data-[focused=true]:bg-accent/10 data-[selected=true]:bg-accent/5 dark:data-[focused=true]:bg-accent/15 dark:data-[selected=true]:bg-accent/8"
              :text-value="`${teammate.name} ${teammate.role}`"
            >
              <div class="flex flex-col gap-0.5">
                <span class="text-sm font-medium text-foreground">{{ teammate.name }}</span>
                <span class="text-xs text-muted">{{ teammate.role }}</span>
              </div>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  </div>
</template>
