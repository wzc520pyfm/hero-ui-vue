<script setup lang="ts">
import { ref } from "vue";
import { Table, type Selection } from "@hero-ui-vue/vue";
import SelectionCheckbox from "./SelectionCheckbox.vue";
import { people } from "./people";

const selectedKeys = ref<Selection>(new Set());
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="Selectable table"
        selection-mode="multiple"
        v-model:selected-keys="selectedKeys"
      >
        <Table.Header>
          <Table.Column id="select"><SelectionCheckbox /></Table.Column>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="role">Role</Table.Column>
        </Table.Header>
        <Table.Body :items="people">
          <template #default="person">
            <Table.Row :id="person.id" :text-value="person.name">
              <Table.Cell><SelectionCheckbox /></Table.Cell>
              <Table.Cell>{{ person.name }}</Table.Cell>
              <Table.Cell>{{ person.role }}</Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
