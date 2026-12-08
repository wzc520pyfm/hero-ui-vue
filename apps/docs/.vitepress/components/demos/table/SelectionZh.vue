<script setup lang="ts">
import { computed, ref } from "vue";
import { Checkbox, Table, type Selection } from "@hero-ui-vue/vue";

const users = [
  { email: "kate@acme.com", id: 1, name: "Kate Moore", role: "首席执行官", status: "在职" },
  { email: "john@acme.com", id: 2, name: "John Smith", role: "首席技术官", status: "在职" },
  { email: "sara@acme.com", id: 3, name: "Sara Johnson", role: "首席营销官", status: "休假" },
  { email: "michael@acme.com", id: 4, name: "Michael Brown", role: "首席财务官", status: "在职" },
];

const selectedKeys = ref<Selection>(new Set());

const selectedLabel = computed(() => {
  const keys = selectedKeys.value;
  if (keys === "all") return "全部";
  if (keys.size > 0) return Array.from(keys).join(", ");
  return "无";
});
</script>

<template>
  <div class="flex flex-col gap-3">
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          aria-label="带选择的表格"
          class="min-w-[600px]"
          selection-mode="multiple"
          v-model:selected-keys="selectedKeys"
        >
          <Table.Header>
            <Table.Column class="pe-0">
              <Checkbox aria-label="全选" slot="selection">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                </Checkbox.Content>
              </Checkbox>
            </Table.Column>
            <Table.Column is-row-header>姓名</Table.Column>
            <Table.Column>角色</Table.Column>
            <Table.Column>状态</Table.Column>
            <Table.Column>邮箱</Table.Column>
          </Table.Header>
          <Table.Body :items="users">
            <template #default="user">
              <Table.Row :id="user.id" :text-value="user.name">
                <Table.Cell class="pe-0">
                  <Checkbox :aria-label="`选择 ${user.name}`" slot="selection" variant="secondary">
                    <Checkbox.Content>
                      <Checkbox.Control>
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                    </Checkbox.Content>
                  </Checkbox>
                </Table.Cell>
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
    <p class="text-sm text-muted">
      已选：<span class="font-medium">{{ selectedLabel }}</span>
    </p>
  </div>
</template>
