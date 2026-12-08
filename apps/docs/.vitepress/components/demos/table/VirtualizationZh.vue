<script setup lang="ts">
import { Table, TableLayout, Virtualizer } from "@hero-ui-vue/vue";

interface User {
  id: number;
  name: string;
  role: string;
  email: string;
}

const roles = [
  "软件工程师",
  "高级工程师",
  "资深工程师",
  "产品经理",
  "设计师",
  "数据分析师",
  "测试工程师",
  "DevOps 工程师",
  "营销经理",
  "销售代表",
];

const firstNames = [
  "Emma", "Liam", "Olivia", "Noah", "Ava", "James", "Sophia", "Oliver", "Isabella", "Lucas",
  "Mia", "Ethan", "Charlotte", "Mason", "Amelia", "Logan", "Harper", "Alexander", "Ella", "Benjamin",
];

const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Anderson", "Taylor", "Thomas", "Jackson", "White", "Harris", "Clark", "Lewis", "Robinson", "Walker",
];

function generateUsers(count: number): User[] {
  const users: User[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length];
    const name = `${firstName} ${lastName}`;
    users.push({
      email: `${firstName?.toLowerCase()}.${lastName?.toLowerCase()}@acme.com`,
      id: i + 1,
      name,
      role: roles[i % roles.length] || "",
    });
  }
  return users;
}

const virtualizedUsers = generateUsers(1000);
</script>

<template>
  <Virtualizer :layout="TableLayout" :layout-options="{ headingHeight: 42, rowHeight: 42 }">
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          aria-label="1000 行虚拟化表格"
          class="h-[300px] min-w-[700px] overflow-auto"
        >
          <Table.Header class="h-full w-full">
            <Table.Column is-row-header id="name" :min-width="160">姓名</Table.Column>
            <Table.Column id="role" :min-width="220">角色</Table.Column>
            <Table.Column id="email" :min-width="240">邮箱</Table.Column>
          </Table.Header>
          <Table.Body :items="virtualizedUsers">
            <template #default="user">
              <Table.Row :id="user.id" :text-value="user.name">
                <Table.Cell>{{ user.name }}</Table.Cell>
                <Table.Cell>{{ user.role }}</Table.Cell>
                <Table.Cell>{{ user.email }}</Table.Cell>
              </Table.Row>
            </template>
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  </Virtualizer>
</template>
