<script setup lang="ts">
import { Chip, Table } from "@hero-ui-vue/vue";
</script>

<template>
  <Table>
    <Table.ResizableContainer>
      <Table.Content aria-label="Table with resizable columns" class="min-w-[700px]">
        <Table.Header>
          <Table.Column is-row-header default-width="1fr" id="name" :min-width="160">
            Name
            <Table.ColumnResizer />
          </Table.Column>
          <Table.Column default-width="1fr" id="role" :min-width="220">
            Role
            <Table.ColumnResizer />
          </Table.Column>
          <Table.Column default-width="1fr" id="status" :min-width="100">
            Status
            <Table.ColumnResizer />
          </Table.Column>
          <Table.Column default-width="1fr" id="email" :min-width="200">
            Email
          </Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Kate Moore</Table.Cell>
            <Table.Cell>CEO</Table.Cell>
            <Table.Cell>
              <Chip color="success" size="sm" variant="soft">Active</Chip>
            </Table.Cell>
            <Table.Cell>kate@acme.com</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>John Smith</Table.Cell>
            <Table.Cell>CTO</Table.Cell>
            <Table.Cell>
              <Chip color="success" size="sm" variant="soft">Active</Chip>
            </Table.Cell>
            <Table.Cell>john@acme.com</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Sara Johnson</Table.Cell>
            <Table.Cell>CMO</Table.Cell>
            <Table.Cell>
              <Chip color="warning" size="sm" variant="soft">On Leave</Chip>
            </Table.Cell>
            <Table.Cell>sara@acme.com</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Michael Brown</Table.Cell>
            <Table.Cell>CFO</Table.Cell>
            <Table.Cell>
              <Chip color="success" size="sm" variant="soft">Active</Chip>
            </Table.Cell>
            <Table.Cell>michael@acme.com</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Emily Davis</Table.Cell>
            <Table.Cell>Product Manager</Table.Cell>
            <Table.Cell>
              <Chip color="danger" size="sm" variant="soft">Inactive</Chip>
            </Table.Cell>
            <Table.Cell>emily@acme.com</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ResizableContainer>
  </Table>
</template>
