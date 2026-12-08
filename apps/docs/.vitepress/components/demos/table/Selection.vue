<script setup lang="ts">
import { computed, ref } from "vue";
import { Checkbox, Table, type Selection } from "@hero-ui-vue/vue";

const users = [
  { email: "kate@acme.com", id: 1, name: "Kate Moore", role: "CEO", status: "Active" },
  { email: "john@acme.com", id: 2, name: "John Smith", role: "CTO", status: "Active" },
  { email: "sara@acme.com", id: 3, name: "Sara Johnson", role: "CMO", status: "On Leave" },
  { email: "michael@acme.com", id: 4, name: "Michael Brown", role: "CFO", status: "Active" },
];

const selectedKeys = ref<Selection>(new Set());

const selectedLabel = computed(() => {
  const keys = selectedKeys.value;
  if (keys === "all") return "All";
  if (keys.size > 0) return Array.from(keys).join(", ");
  return "None";
});
</script>

<template>
  <div class="flex flex-col gap-3">
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          aria-label="Table with selection"
          class="min-w-[600px]"
          selection-mode="multiple"
          v-model:selected-keys="selectedKeys"
        >
          <Table.Header>
            <Table.Column class="pe-0">
              <Checkbox aria-label="Select all" slot="selection">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                </Checkbox.Content>
              </Checkbox>
            </Table.Column>
            <Table.Column is-row-header>Name</Table.Column>
            <Table.Column>Role</Table.Column>
            <Table.Column>Status</Table.Column>
            <Table.Column>Email</Table.Column>
          </Table.Header>
          <Table.Body :items="users">
            <template #default="user">
              <Table.Row :id="user.id" :text-value="user.name">
                <Table.Cell class="pe-0">
                  <Checkbox :aria-label="`Select ${user.name}`" slot="selection" variant="secondary">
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
      Selected: <span class="font-medium">{{ selectedLabel }}</span>
    </p>
  </div>
</template>
