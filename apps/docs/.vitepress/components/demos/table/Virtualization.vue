<script setup lang="ts">
import { Table, TableLayout, Virtualizer } from "@hero-ui-vue/vue";

const items = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  name: `Person ${i + 1}`,
  role: i % 2 === 0 ? "Engineer" : "Designer",
  email: `person${i + 1}@acme.com`,
}));
</script>

<template>
  <Virtualizer :layout="TableLayout" :layout-options="{ rowHeight: 42, headingHeight: 42 }">
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          aria-label="Virtualized table with 1000 rows"
          class="h-[320px] min-w-[700px] overflow-auto"
        >
          <Table.Header>
            <Table.Column id="name" is-row-header :min-width="160">Name</Table.Column>
            <Table.Column id="role" :min-width="160">Role</Table.Column>
            <Table.Column id="email" :min-width="200">Email</Table.Column>
          </Table.Header>
          <Table.Body :items="items">
            <template #default="person">
              <Table.Row :id="person.id" :text-value="person.name">
                <Table.Cell>{{ person.name }}</Table.Cell>
                <Table.Cell>{{ person.role }}</Table.Cell>
                <Table.Cell>{{ person.email }}</Table.Cell>
              </Table.Row>
            </template>
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  </Virtualizer>
</template>
