<script setup lang="ts">
import { Table } from "@hero-ui-vue/vue";
import { people } from "./people";
</script>

<template>
  <Table class="max-w-xl">
    <Table.ScrollContainer>
      <Table.Content aria-label="Custom styles">
        <Table.Header>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="role">Role</Table.Column>
        </Table.Header>
        <Table.Body :items="people.slice(0, 3)">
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
