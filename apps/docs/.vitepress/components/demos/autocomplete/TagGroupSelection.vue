<script setup lang="ts">
import { ref } from "vue";
import {
  Autocomplete,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  Tag,
  TagGroup,
  useFilter,
  type Key,
} from "@hero-ui-vue/vue";

const tags = [
  { id: "react", name: "React" },
  { id: "typescript", name: "TypeScript" },
  { id: "javascript", name: "JavaScript" },
  { id: "nodejs", name: "Node.js" },
  { id: "python", name: "Python" },
  { id: "vue", name: "Vue" },
  { id: "angular", name: "Angular" },
  { id: "nextjs", name: "Next.js" },
];

const selectedKeys = ref<Key[]>([]);
const { contains } = useFilter({ sensitivity: "base" });

function onRemoveTags(keys: Set<Key>) {
  selectedKeys.value = selectedKeys.value.filter((key) => !keys.has(key));
}

function tagFor(key: unknown) {
  return tags.find((tag) => tag.id === key);
}
</script>

<template>
  <Autocomplete
    v-model="selectedKeys"
    class="w-[256px]"
    placeholder="Select tags"
    selection-mode="multiple"
  >
    <Label>Tags</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value>
        <template #default="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder || state.selectedItems.length === 0">
            {{ defaultChildren }}
          </template>
          <TagGroup v-else size="sm" @remove="onRemoveTags">
            <TagGroup.List>
              <template v-for="item in state.selectedItems" :key="String(item.key)">
                <Tag v-if="tagFor(item.key)" :id="tagFor(item.key)!.id">
                  {{ tagFor(item.key)!.name }}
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
        <SearchField auto-focus aria-label="Search tags" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search tags..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>No tags found</EmptyState>
          </template>
          <ListBox.Item v-for="tag in tags" :id="tag.id" :key="tag.id" :text-value="tag.name">
            {{ tag.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
