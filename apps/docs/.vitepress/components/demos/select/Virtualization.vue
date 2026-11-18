<script setup lang="ts">
import { Description, Label, ListBox, ListLayout, Select, Virtualizer } from "@hero-ui-vue/vue";

interface User {
  id: number;
  name: string;
  email: string;
}

const firstNames = [
  "Emma",
  "Liam",
  "Olivia",
  "Noah",
  "Ava",
  "James",
  "Sophia",
  "Oliver",
  "Isabella",
  "Lucas",
  "Mia",
  "Ethan",
  "Charlotte",
  "Mason",
  "Amelia",
  "Logan",
  "Harper",
  "Alexander",
  "Ella",
  "Benjamin",
];
const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Anderson",
  "Taylor",
  "Thomas",
  "Jackson",
  "White",
  "Harris",
  "Clark",
  "Lewis",
  "Robinson",
  "Walker",
];

function generateUsers(count: number): User[] {
  const users: User[] = [];
  for (let i = 0; i < count; i += 1) {
    const firstName = firstNames[i % firstNames.length]!;
    const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length]!;
    const name = `${firstName} ${lastName}`;
    users.push({
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@acme.com`,
      id: i + 1,
      name,
    });
  }
  return users;
}

const users = generateUsers(1000);
</script>

<template>
  <Select class="w-[256px]" placeholder="Select a user">
    <Label>User</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <Virtualizer :layout="ListLayout" :layout-options="{ rowHeight: 50 }">
        <ListBox aria-label="Users" class="max-h-[320px] overflow-y-auto">
          <ListBox.Collection :items="users">
            <template #default="{ item }">
              <ListBox.Item :id="item.id" :text-value="item.name">
                <div class="flex flex-col">
                  <Label>{{ item.name }}</Label>
                  <Description>{{ item.email }}</Description>
                </div>
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </template>
          </ListBox.Collection>
        </ListBox>
      </Virtualizer>
    </Select.Popover>
  </Select>
</template>
