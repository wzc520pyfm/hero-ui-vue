<script setup lang="ts">
import { ref } from "vue";
import { Description, EmptyState, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Key } from "@hero-ui-vue/vue";
import { CircleXmarkFillIcon } from "../gravity-icons";

type TagItem = { id: string; name: string };
const tags = ref<TagItem[]>([
    { id: "news", name: "News" },
    { id: "travel", name: "Travel" },
    { id: "gaming", name: "Gaming" },
    { id: "shopping", name: "Shopping" },
]);
const frameworks = ref<TagItem[]>([
    { id: "react", name: "React" },
    { id: "vue", name: "Vue" },
    { id: "angular", name: "Angular" },
    { id: "svelte", name: "Svelte" },
]);

function asTag(item: unknown) {
  return item as TagItem;
}

function onRemoveTags(keys: Set<Key>) {
  tags.value = tags.value.filter((tag) => !keys.has(tag.id));
}

function onRemoveFrameworks(keys: Set<Key>) {
  frameworks.value = frameworks.value.filter((tag) => !keys.has(tag.id));
}
</script>
<template>
  <div class="flex flex-col gap-8">
    <div class="w-sm">
      <TagGroup selection-mode="single" @remove="onRemoveTags">
        <Label>Default Remove Button</Label>
        <TagGroup.List :items="tags">
          <template #default="{ item }">
            <Tag :id="asTag(item).id" :text-value="asTag(item).name">{{ asTag(item).name }}</Tag>
          </template>
          <template #renderEmptyState>
            <EmptyState class="p-1">No categories found</EmptyState>
          </template>
        </TagGroup.List>
        <Description>Click the X to remove tags</Description>
      </TagGroup>
    </div>
    <div class="w-md">
      <TagGroup selection-mode="single" @remove="onRemoveFrameworks">
        <Label>Custom Remove Button</Label>
        <TagGroup.List :items="frameworks">
          <template #default="{ item }">
            <Tag :id="asTag(item).id" :text-value="asTag(item).name" v-slot="renderProps">
              {{ asTag(item).name }}
              <Tag.RemoveButton v-if="renderProps.allowsRemoving">
                <CircleXmarkFillIcon />
              </Tag.RemoveButton>
            </Tag>
          </template>
          <template #renderEmptyState>
            <EmptyState class="p-1">No frameworks found</EmptyState>
          </template>
        </TagGroup.List>
        <Description>Custom remove button with icon</Description>
      </TagGroup>
    </div>
  </div>
</template>
