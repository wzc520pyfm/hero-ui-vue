<script setup lang="ts">
import { computed, ref } from "vue";
import { Table, type SortDescriptor } from "@hero-ui-vue/vue";
import { people } from "./people";

const sortDescriptor = ref<SortDescriptor>({ column: "name", direction: "ascending" });

const sorted = computed(() => {
  const { column, direction } = sortDescriptor.value;
  const factor = direction === "ascending" ? 1 : -1;
  return [...people].sort((a, b) => {
    const left = String(a[column as keyof typeof a] ?? "");
    const right = String(b[column as keyof typeof b] ?? "");
    return left.localeCompare(right) * factor;
  });
});
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="Sortable table"
        v-model:sort-descriptor="sortDescriptor"
      >
        <Table.Header>
          <Table.Column id="name" is-row-header allows-sorting>
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">Name</Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column id="role" allows-sorting>
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">Role</Table.SortableColumnHeader>
            </template>
          </Table.Column>
        </Table.Header>
        <Table.Body :items="sorted">
          <template #default="person">
            <Table.Row :id="person.id" :text-value="person.name">
              <Table.Cell>{{ person.name }}</Table.Cell>
              <Table.Cell>{{ person.role }}</Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
