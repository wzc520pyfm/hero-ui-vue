<script setup lang="ts">
import { Table } from "@hero-ui-vue/vue";

const headerCell = "text-xs font-semibold uppercase tracking-wide text-muted";

const rowClass =
  "border-t border-border/60 transition-colors hover:bg-default even:bg-surface-secondary";
</script>
<template>
  <Table class="w-full max-w-2xl overflow-hidden rounded-xl border border-border/80 shadow-sm">
    <Table.ScrollContainer>
      <Table.Content aria-label="团队成员" class="min-w-[600px]">
        <Table.Header class="bg-surface-secondary">
          <Table.Column is-row-header :class="headerCell">姓名</Table.Column>
          <Table.Column :class="headerCell">角色</Table.Column>
          <Table.Column :class="headerCell">状态</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row :class="rowClass">
            <Table.Cell class="font-medium text-foreground">Kate Moore</Table.Cell>
            <Table.Cell>CEO</Table.Cell>
            <Table.Cell>在职</Table.Cell>
          </Table.Row>
          <Table.Row :class="rowClass">
            <Table.Cell class="font-medium text-foreground">John Smith</Table.Cell>
            <Table.Cell>CTO</Table.Cell>
            <Table.Cell>在职</Table.Cell>
          </Table.Row>
          <Table.Row :class="rowClass">
            <Table.Cell class="font-medium text-foreground">Sara Johnson</Table.Cell>
            <Table.Cell>CMO</Table.Cell>
            <Table.Cell>休假中</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
