<script setup lang="ts">
import { Avatar, Button, Chip, Table } from "@hero-ui-vue/vue";
import { people, statusColor } from "./people";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Custom cells">
        <Table.Header>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="role">Role</Table.Column>
          <Table.Column id="status">Status</Table.Column>
          <Table.Column id="actions">Actions</Table.Column>
        </Table.Header>
        <Table.Body :items="people">
          <template #default="person">
            <Table.Row :id="person.id" :text-value="person.name">
              <Table.Cell>
                <span class="flex items-center gap-2">
                  <Avatar size="sm">
                    <Avatar.Fallback>{{ initials(person.name) }}</Avatar.Fallback>
                  </Avatar>
                  {{ person.name }}
                </span>
              </Table.Cell>
              <Table.Cell>{{ person.role }}</Table.Cell>
              <Table.Cell>
                <Chip :color="statusColor[person.status]" size="sm" variant="soft">
                  {{ person.status }}
                </Chip>
              </Table.Cell>
              <Table.Cell>
                <Button size="sm" variant="secondary">View</Button>
              </Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
