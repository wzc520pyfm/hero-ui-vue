<script setup lang="ts">
import { EmptyState, Table } from "@hero-ui-vue/vue";
import { Tray } from "../../icons";
</script>

<template>
  <Table class="min-h-[200px]">
    <Table.ScrollContainer>
      <Table.Content aria-label="空表格" class="h-full min-w-[600px]">
        <Table.Header>
          <Table.Column is-row-header>姓名</Table.Column>
          <Table.Column>角色</Table.Column>
          <Table.Column>状态</Table.Column>
          <Table.Column>邮箱</Table.Column>
        </Table.Header>
        <Table.Body :items="[]">
          <template #empty>
            <EmptyState class="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
              <Tray class="size-6 text-muted" />
              <span class="text-sm text-muted">未找到结果</span>
            </EmptyState>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
