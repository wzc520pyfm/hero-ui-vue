<script setup lang="ts">
import { computed, ref } from "vue";
import { Table, type SortDescriptor } from "@hero-ui-vue/vue";

interface User {
  id: number;
  name: string;
  role: string;
  status: string;
  email: string;
}

const users: User[] = [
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
];

const sortDescriptor = ref<SortDescriptor>({ column: "name", direction: "ascending" });

const sortedUsers = computed(() => {
  return [...users].sort((a, b) => {
    const col = sortDescriptor.value.column as keyof User;
    const first = String(a[col]);
    const second = String(b[col]);
    let cmp = first.localeCompare(second);
    if (sortDescriptor.value.direction === "descending") cmp *= -1;
    return cmp;
  });
});
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="可排序表格"
        class="min-w-[600px]"
        v-model:sort-descriptor="sortDescriptor"
      >
        <Table.Header>
          <Table.Column id="name" is-row-header allows-sorting>
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">姓名</Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column id="role" allows-sorting>
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">角色</Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column id="status" allows-sorting>
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">状态</Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column id="email" allows-sorting>
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">邮箱</Table.SortableColumnHeader>
            </template>
          </Table.Column>
        </Table.Header>
        <Table.Body :items="sortedUsers">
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
  </Table>
</template>
