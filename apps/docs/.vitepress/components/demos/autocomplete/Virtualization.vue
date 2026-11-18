<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Autocomplete,
  Description,
  EmptyState,
  Label,
  ListBox,
  ListLayout,
  SearchField,
  Virtualizer,
  useFilter,
} from "@hero-ui-vue/vue";

interface User {
  email: string;
  id: number;
  name: string;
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

const selectedKey = ref<number | null>(null);
const searchQuery = ref("");
const { contains } = useFilter({ sensitivity: "base" });
const allUsers = generateUsers(1000);
const filteredUsers = computed(() => {
  if (!searchQuery.value) return allUsers;
  return allUsers.filter(
    (user) => contains(user.name, searchQuery.value) || contains(user.email, searchQuery.value),
  );
});
</script>

<template>
  <Autocomplete
    v-model="selectedKey"
    allows-empty-collection
    class="w-[300px]"
    placeholder="Select a user"
    selection-mode="single"
  >
    <Label>User</Label>
    <Autocomplete.Trigger>
      <Autocomplete.Value />
      <Autocomplete.ClearButton />
      <Autocomplete.Indicator />
    </Autocomplete.Trigger>
    <Autocomplete.Popover>
      <Autocomplete.Filter v-model:input-value="searchQuery">
        <SearchField
          auto-focus
          aria-label="Search users"
          class="sticky top-0 z-10"
          name="search"
          variant="secondary"
        >
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search users..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <Virtualizer :layout="ListLayout" :layout-options="{ rowHeight: 50 }">
          <ListBox :items="filteredUsers">
            <template #empty>
              <EmptyState>No results found</EmptyState>
            </template>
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
      </Autocomplete.Filter>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
