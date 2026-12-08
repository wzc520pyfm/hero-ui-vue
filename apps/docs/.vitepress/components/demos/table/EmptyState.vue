<script setup lang="ts">
import { EmptyState, Table } from "@hero-ui-vue/vue";
import { Tray } from "../../icons";
</script>

<template>
  <Table class="min-h-[200px]">
    <Table.ScrollContainer>
      <Table.Content aria-label="Empty table" class="h-full min-w-[600px]">
        <Table.Header>
          <Table.Column is-row-header>Name</Table.Column>
          <Table.Column>Role</Table.Column>
          <Table.Column>Status</Table.Column>
          <Table.Column>Email</Table.Column>
        </Table.Header>
        <Table.Body :items="[]">
          <template #empty>
            <EmptyState class="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
              <Tray class="size-6 text-muted" />
              <span class="text-sm text-muted">No results found</span>
            </EmptyState>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
