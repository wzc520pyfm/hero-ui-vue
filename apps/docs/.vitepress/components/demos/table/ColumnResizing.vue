<script setup lang="ts">
import { Table } from "@hero-ui-vue/vue";
import { people } from "./people";
</script>

<template>
  <Table>
    <Table.ResizableContainer>
      <Table.Content aria-label="Column resizing" class="min-w-[700px]">
        <Table.Header>
          <Table.Column id="name" is-row-header default-width="1fr" :min-width="160">
            Name
            <Table.ColumnResizer />
          </Table.Column>
          <Table.Column id="role" default-width="1fr" :min-width="160">
            Role
            <Table.ColumnResizer />
          </Table.Column>
          <Table.Column id="email" default-width="1fr" :min-width="200">
            Email
          </Table.Column>
        </Table.Header>
        <Table.Body :items="people">
          <template #default="person">
            <Table.Row :id="person.id" :text-value="person.name">
              <Table.Cell>{{ person.name }}</Table.Cell>
              <Table.Cell>{{ person.role }}</Table.Cell>
              <Table.Cell>{{ person.email }}</Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ResizableContainer>
  </Table>
</template>
