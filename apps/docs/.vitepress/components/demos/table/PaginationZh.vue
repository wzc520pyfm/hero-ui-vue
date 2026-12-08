<script setup lang="ts">
import { computed, ref } from "vue";
import { Pagination, Table } from "@hero-ui-vue/vue";

const columns = [
  { id: "name", name: "姓名" },
  { id: "role", name: "角色" },
  { id: "status", name: "状态" },
  { id: "email", name: "邮箱" },
];

const users = [
  { email: "kate@acme.com", id: 1, name: "Kate Moore", role: "首席执行官", status: "在职" },
  { email: "john@acme.com", id: 2, name: "John Smith", role: "首席技术官", status: "在职" },
  { email: "sara@acme.com", id: 3, name: "Sara Johnson", role: "首席营销官", status: "休假" },
  { email: "michael@acme.com", id: 4, name: "Michael Brown", role: "首席财务官", status: "在职" },
  {
    email: "emily@acme.com",
    id: 5,
    name: "Emily Davis",
    role: "产品经理",
    status: "未激活",
  },
  { email: "davis@acme.com", id: 6, name: "Davis Wilson", role: "首席设计师", status: "在职" },
  {
    email: "olivia@acme.com",
    id: 7,
    name: "Olivia Martinez",
    role: "前端工程师",
    status: "在职",
  },
  {
    email: "james@acme.com",
    id: 8,
    name: "James Taylor",
    role: "后端工程师",
    status: "在职",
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
      <Table.Content aria-label="带分页的表格" class="min-w-[600px]">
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
          {{ start }}–{{ end }} / 共 {{ users.length }} 条
        </Pagination.Summary>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous :is-disabled="page === 1" @press="page = Math.max(1, page - 1)">
              <Pagination.PreviousIcon />
              上一页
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
              下一页
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </Table.Footer>
  </Table>
</template>
