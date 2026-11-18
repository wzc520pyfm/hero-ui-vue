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
  useFilter,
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

const selectedKey = ref<string | null>(null);
const { contains } = useFilter({ sensitivity: "base" });

function userFor(key: unknown) {
  return users.find((user) => user.id === key);
}
</script>

<template>
  <Autocomplete
    v-model="selectedKey"
    class="w-[256px]"
    placeholder="Select a user"
    selection-mode="single"
  >
    <Label>User</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value>
        <template #default="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder || state.selectedItems.length === 0 || !userFor(state.selectedItems[0]?.key)">
            {{ defaultChildren }}
          </template>
          <template v-else-if="state.selectedItems.length > 1">
            {{ state.selectedItems.length }} users selected
          </template>
          <div v-else class="flex items-center gap-2">
            <Avatar class="size-4" size="sm">
              <Avatar.Image :src="userFor(state.selectedItems[0]?.key)!.avatarUrl" />
              <Avatar.Fallback>{{ userFor(state.selectedItems[0]?.key)!.fallback }}</Avatar.Fallback>
            </Avatar>
            <span>{{ userFor(state.selectedItems[0]?.key)!.name }}</span>
          </div>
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
