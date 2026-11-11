<script setup lang="ts">
import { computed, ref } from "vue";
import { Pagination, Table } from "@hero-ui-vue/vue";
import { people } from "./people";

const page = ref(1);
const pageSize = 3;
const totalPages = computed(() => Math.ceil(people.length / pageSize));
const paged = computed(() => {
  const start = (page.value - 1) * pageSize;
  return people.slice(start, start + pageSize);
});
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Paginated table">
        <Table.Header>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="role">Role</Table.Column>
          <Table.Column id="email">Email</Table.Column>
        </Table.Header>
        <Table.Body :items="paged">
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
    <Table.Footer class="justify-end">
      <Pagination>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous :is-disabled="page === 1" @press="page -= 1">
              <Pagination.PreviousIcon />
              <span>Previous</span>
            </Pagination.Previous>
          </Pagination.Item>
          <Pagination.Item v-for="p in totalPages" :key="p">
            <Pagination.Link :is-active="p === page" @press="page = p">
              {{ p }}
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next :is-disabled="page === totalPages" @press="page += 1">
              <span>Next</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </Table.Footer>
  </Table>
</template>
