<script setup lang="ts">
import { ref } from "vue";
import { Spinner, Table } from "@hero-ui-vue/vue";
import { people, type Person } from "./people";

const rows = ref<Person[]>(people.slice(0, 3));
const isLoading = ref(false);
const hasMore = ref(true);

function onLoadMore() {
  if (isLoading.value || !hasMore.value) return;
  isLoading.value = true;
  window.setTimeout(() => {
    const next = people.slice(rows.value.length, rows.value.length + 3);
    rows.value = [...rows.value, ...next];
    if (rows.value.length >= people.length) hasMore.value = false;
    isLoading.value = false;
  }, 600);
}
</script>

<template>
  <Table>
    <Table.ScrollContainer class="max-h-[240px] overflow-auto">
      <Table.Content aria-label="Async loading table">
        <Table.Header>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="role">Role</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Collection :items="rows">
            <template #default="person">
              <Table.Row :id="person.id" :text-value="person.name">
                <Table.Cell>{{ person.name }}</Table.Cell>
                <Table.Cell>{{ person.role }}</Table.Cell>
              </Table.Row>
            </template>
          </Table.Collection>
          <Table.LoadMore
            v-if="hasMore"
            :is-loading="isLoading"
            :scroll-offset="0"
            @load-more="onLoadMore"
          >
            <Table.LoadMoreContent>
              <Spinner size="sm" />
              Loading more
            </Table.LoadMoreContent>
          </Table.LoadMore>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
