<script setup lang="ts">
import { Table } from "@hero-ui-vue/vue";
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="空表格">
        <Table.Header>
          <Table.Column id="name" is-row-header>姓名</Table.Column>
          <Table.Column id="role">角色</Table.Column>
        </Table.Header>
        <Table.Body :items="[]" :render-empty-state="() => 'No rows found.'" />
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
