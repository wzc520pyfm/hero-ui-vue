<script setup lang="ts">
import { ref } from "vue";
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
  type Key,
} from "@hero-ui-vue/vue";

const emails = [
  { email: "alice@example.com", id: "alice@example.com", name: "Alice Johnson" },
  { email: "bob@example.com", id: "bob@example.com", name: "Bob Smith" },
  { email: "charlie@example.com", id: "charlie@example.com", name: "Charlie Brown" },
  { email: "diana@example.com", id: "diana@example.com", name: "Diana Prince" },
  { email: "eve@example.com", id: "eve@example.com", name: "Eve Wilson" },
];

const selectedKeys = ref<Key[]>([]);
const { contains } = useFilter({ sensitivity: "base" });

function onRemoveTags(keys: Set<Key>) {
  selectedKeys.value = selectedKeys.value.filter((key) => !keys.has(key));
}

function emailFor(key: unknown) {
  return emails.find((entry) => entry.id === key);
}
</script>

<template>
  <Autocomplete
    v-model="selectedKeys"
    class="w-[256px]"
    placeholder="Add recipients"
    selection-mode="multiple"
  >
    <Label>To</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value>
        <template #default="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder || state.selectedItems.length === 0">
            {{ defaultChildren }}
          </template>
          <TagGroup v-else size="sm" @remove="onRemoveTags">
            <TagGroup.List>
              <template v-for="item in state.selectedItems" :key="String(item.key)">
                <Tag v-if="emailFor(item.key)" :id="emailFor(item.key)!.id">
                  {{ emailFor(item.key)!.email }}
                </Tag>
              </template>
            </TagGroup.List>
          </TagGroup>
        </template>
      </Autocomplete.Value>
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter :filter="contains">
        <SearchField auto-focus aria-label="Search emails" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search emails..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>No recipients found</EmptyState>
          </template>
          <ListBox.Item
            v-for="email in emails"
            :id="email.id"
            :key="email.id"
            :text-value="email.email"
          >
            <div class="flex flex-col">
              <Label>{{ email.name }}</Label>
              <Description>{{ email.email }}</Description>
            </div>
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
