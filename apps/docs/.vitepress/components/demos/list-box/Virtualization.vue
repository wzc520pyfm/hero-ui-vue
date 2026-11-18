<script setup lang="ts">
import { Description, Label, ListBox, ListLayout, Virtualizer } from "@hero-ui-vue/vue";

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

function generateUsers(n: number): User[] {
  const users: User[] = [];
  for (let i = 0; i < n; i += 1) {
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
  <Virtualizer :layout="ListLayout" :layout-options="{ rowHeight: 50 }">
    <ListBox
      aria-label="Virtualized list with 1000 items"
      class="h-[400px] w-[300px] overflow-y-auto"
      :items="users"
    >
      <template #default="{ item }">
        <ListBox.Item :id="item.id" :text-value="item.name">
          <div class="flex flex-col">
            <Label>{{ item.name }}</Label>
            <Description>{{ item.email }}</Description>
          </div>
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </template>
    </ListBox>
  </Virtualizer>
</template>
