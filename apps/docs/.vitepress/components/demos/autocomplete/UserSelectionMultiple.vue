<script setup lang="ts">
import { ref } from "vue";
import {
  Autocomplete,
  Avatar,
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

const users = [
  {
    avatarUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg",
    email: "bob@heroui.com",
    fallback: "B",
    id: "1",
    name: "Bob",
  },
  {
    avatarUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg",
    email: "fred@heroui.com",
    fallback: "F",
    id: "2",
    name: "Fred",
  },
  {
    avatarUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg",
    email: "martha@heroui.com",
    fallback: "M",
    id: "3",
    name: "Martha",
  },
  {
    avatarUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg",
    email: "john@heroui.com",
    fallback: "J",
    id: "4",
    name: "John",
  },
  {
    avatarUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg",
    email: "jane@heroui.com",
    fallback: "J",
    id: "5",
    name: "Jane",
  },
];

const selectedKeys = ref<Key[]>([]);
const { contains } = useFilter({ sensitivity: "base" });

function onRemoveTags(keys: Set<Key>) {
  selectedKeys.value = selectedKeys.value.filter((key) => !keys.has(key));
}

function userFor(key: unknown) {
  return users.find((user) => user.id === key);
}
</script>

<template>
  <Autocomplete
    v-model="selectedKeys"
    :default-value="['1', '2']"
    class="w-[256px]"
    placeholder="Select your teammates"
    selection-mode="multiple"
  >
    <Label>Users</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value>
        <template #default="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder || state.selectedItems.length === 0">
            {{ defaultChildren }}
          </template>
          <TagGroup v-else size="sm" @remove="onRemoveTags">
            <TagGroup.List>
              <template v-for="item in state.selectedItems" :key="String(item.key)">
                <Tag v-if="userFor(item.key)" :id="userFor(item.key)!.id">
                  <Avatar class="size-4" size="sm">
                    <Avatar.Image :src="userFor(item.key)!.avatarUrl" />
                    <Avatar.Fallback>{{ userFor(item.key)!.fallback }}</Avatar.Fallback>
                  </Avatar>
                  <span>{{ userFor(item.key)!.name }}</span>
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
        <SearchField auto-focus aria-label="Search users" name="search" variant="secondary">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search users..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ListBox>
          <template #empty>
            <EmptyState>No results found</EmptyState>
          </template>
          <ListBox.Item
            v-for="user in users"
            :id="user.id"
            :key="user.id"
            :text-value="user.name"
          >
            <Avatar size="sm">
              <Avatar.Image :src="user.avatarUrl" />
              <Avatar.Fallback>{{ user.fallback }}</Avatar.Fallback>
            </Avatar>
            <div class="flex flex-col">
              <Label>{{ user.name }}</Label>
              <Description>{{ user.email }}</Description>
            </div>
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
