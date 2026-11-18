<script setup lang="ts">
import { Avatar, Description, Label, ListBox, Select } from "@hero-ui-vue/vue";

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

function selectedUser(key: unknown) {
  return users.find((user) => user.id === key);
}
</script>
<template>
  <Select class="w-[256px]" placeholder="Select a user">
    <Label>User</Label>
    <Select.Trigger>
      <Select.Value>
        <template #default="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder || state.selectedItems.length === 0">
            {{ defaultChildren }}
          </template>
          <template v-else-if="state.selectedItems.length > 1">
            {{ state.selectedItems.length }} users selected
          </template>
          <span v-else-if="selectedUser(state.selectedItems[0]?.key)" class="flex items-center gap-2">
            <Avatar class="size-4" size="sm">
              <Avatar.Image :src="selectedUser(state.selectedItems[0]?.key)!.avatarUrl" />
              <Avatar.Fallback>{{ selectedUser(state.selectedItems[0]?.key)!.fallback }}</Avatar.Fallback>
            </Avatar>
            <span>{{ selectedUser(state.selectedItems[0]?.key)!.name }}</span>
          </span>
          <template v-else>{{ defaultChildren }}</template>
        </template>
      </Select.Value>
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item v-for="user in users" :id="user.id" :key="user.id" :text-value="user.name">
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
    </Select.Popover>
  </Select>
</template>
