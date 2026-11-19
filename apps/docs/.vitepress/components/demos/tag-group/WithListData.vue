<script setup lang="ts">
import { computed, ref } from "vue";
import { Avatar, Description, EmptyState, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Key, Selection } from "@hero-ui-vue/vue";

type User = { id: string; name: string; avatar: string; fallback: string };
// useListData is not a public Vue export. The same list, selection, and remove behavior lives in component state.
const users = ref<User[]>([
    { id: "fred", name: "Fred", avatar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg", fallback: "F" },
    { id: "michael", name: "Michael", avatar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg", fallback: "M" },
    { id: "jane", name: "Jane", avatar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg", fallback: "J" },
    { id: "alice", name: "Alice", avatar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg", fallback: "A" },
    { id: "bob", name: "Bob", avatar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg", fallback: "B" },
    { id: "charlie", name: "Charlie", avatar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/black.jpg", fallback: "C" },
]);
const selectedKeys = ref<Selection>(new Set<Key>(["fred", "michael"]));

function asUser(item: unknown) {
  return item as User;
}

function onRemove(keys: Set<Key>) {
  users.value = users.value.filter((user) => !keys.has(user.id));
  if (selectedKeys.value !== "all") {
    const next = new Set(selectedKeys.value);
    for (const key of keys) next.delete(key);
    selectedKeys.value = next;
  }
}

function onSelectionChange(keys: Selection) {
  selectedKeys.value = keys;
}

const selectedUsers = computed(() => {
  if (selectedKeys.value === "all") return users.value;
  return users.value.filter((user) => (selectedKeys.value as Set<Key>).has(user.id));
});
</script>
<template>
  <div class="w-sm">
    <TagGroup :selected-keys="selectedKeys" selection-mode="multiple" @remove="onRemove" @selection-change="onSelectionChange">
      <Label>Team Members</Label>
      <TagGroup.List :items="users">
        <template #default="{ item }">
          <Tag :id="asUser(item).id" :text-value="asUser(item).name">
            <Avatar class="size-4" size="sm">
              <Avatar.Image :src="asUser(item).avatar" />
              <Avatar.Fallback>{{ asUser(item).fallback }}</Avatar.Fallback>
            </Avatar>
            {{ asUser(item).name }}
          </Tag>
        </template>
        <template #renderEmptyState>
          <EmptyState class="p-1">No team members</EmptyState>
        </template>
      </TagGroup.List>
      <Description>Select team members for your project</Description>
    </TagGroup>
    <div v-if="selectedKeys !== 'all' && selectedUsers.length > 0" class="mt-4 flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">Selected:</p>
      <div class="flex flex-wrap gap-2">
        <div v-for="user in selectedUsers" :key="user.id + '-selected'" class="flex items-center gap-2 rounded-lg bg-surface-tertiary px-2 py-1">
          <Avatar class="size-4" size="sm">
            <Avatar.Image :src="user.avatar" />
            <Avatar.Fallback>{{ user.fallback }}</Avatar.Fallback>
          </Avatar>
          <span class="text-sm">{{ user.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
