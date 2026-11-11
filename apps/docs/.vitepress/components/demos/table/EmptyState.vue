<script setup lang="ts">
import { Table } from "@hero-ui-vue/vue";
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Empty table">
        <Table.Header>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="role">Role</Table.Column>
        </Table.Header>
        <Table.Body :items="[]" :render-empty-state="() => 'No rows found.'" />
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
