<script setup lang="ts">
import { computed, ref } from "vue";
import { Pagination, Table } from "@hero-ui-vue/vue";

const columns = [
  { id: "name", name: "Name" },
  { id: "role", name: "Role" },
  { id: "status", name: "Status" },
  { id: "email", name: "Email" },
];

const users = [
  { email: "kate@acme.com", id: 1, name: "Kate Moore", role: "CEO", status: "Active" },
  { email: "john@acme.com", id: 2, name: "John Smith", role: "CTO", status: "Active" },
  { email: "sara@acme.com", id: 3, name: "Sara Johnson", role: "CMO", status: "On Leave" },
  { email: "michael@acme.com", id: 4, name: "Michael Brown", role: "CFO", status: "Active" },
  {
    email: "emily@acme.com",
    id: 5,
    name: "Emily Davis",
    role: "Product Manager",
    status: "Inactive",
  },
  { email: "davis@acme.com", id: 6, name: "Davis Wilson", role: "Lead Designer", status: "Active" },
  {
    email: "olivia@acme.com",
    id: 7,
    name: "Olivia Martinez",
    role: "Frontend Engineer",
    status: "Active",
  },
  {
    email: "james@acme.com",
    id: 8,
    name: "James Taylor",
    role: "Backend Engineer",
    status: "Active",
  },
];

const ROWS_PER_PAGE = 4;
const page = ref(1);
const totalPages = computed(() => Math.ceil(users.length / ROWS_PER_PAGE));
const pages = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1));
const paginatedItems = computed(() => {
  const start = (page.value - 1) * ROWS_PER_PAGE;
  return users.slice(start, start + ROWS_PER_PAGE);
});
const start = computed(() => (page.value - 1) * ROWS_PER_PAGE + 1);
const end = computed(() => Math.min(page.value * ROWS_PER_PAGE, users.length));
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Table with pagination" class="min-w-[600px]">
        <Table.Header>
          <Table.Column
            v-for="column in columns"
            :key="column.id"
            :id="column.id"
            :is-row-header="column.id === 'name'"
          >
            {{ column.name }}
          </Table.Column>
        </Table.Header>
        <Table.Body :items="paginatedItems">
          <template #default="user">
            <Table.Row :id="user.id" :text-value="user.name">
              <Table.Cell>{{ user.name }}</Table.Cell>
              <Table.Cell>{{ user.role }}</Table.Cell>
              <Table.Cell>{{ user.status }}</Table.Cell>
              <Table.Cell>{{ user.email }}</Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
    <Table.Footer>
      <Pagination size="sm">
        <Pagination.Summary>
          {{ start }} to {{ end }} of {{ users.length }} results
        </Pagination.Summary>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous :is-disabled="page === 1" @press="page = Math.max(1, page - 1)">
              <Pagination.PreviousIcon />
              Prev
            </Pagination.Previous>
          </Pagination.Item>
          <Pagination.Item v-for="p in pages" :key="p">
            <Pagination.Link :is-active="p === page" @press="page = p">
              {{ p }}
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next
              :is-disabled="page === totalPages"
              @press="page = Math.min(totalPages, page + 1)"
            >
              Next
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </Table.Footer>
  </Table>
</template>
