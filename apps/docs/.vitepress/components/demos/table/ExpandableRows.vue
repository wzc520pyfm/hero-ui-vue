<script setup lang="ts">
import { ref } from "vue";
import { Table, type Selection } from "@hero-ui-vue/vue";
import ExpandableRow, { type FileRow } from "./ExpandableRow.vue";

const data: FileRow[] = [
  {
    children: [
      {
        children: [
          { children: [], date: "7/10/2025", id: "3", title: "Weekly Report", type: "File" },
          { children: [], date: "8/20/2025", id: "4", title: "Budget", type: "File" },
        ],
        date: "8/2/2025",
        id: "2",
        title: "Project",
        type: "Directory",
      },
    ],
    date: "10/20/2025",
    id: "1",
    title: "Documents",
    type: "Directory",
  },
  {
    children: [
      { children: [], date: "1/23/2026", id: "6", title: "Image 1", type: "File" },
      { children: [], date: "2/3/2026", id: "7", title: "Image 2", type: "File" },
    ],
    date: "2/3/2026",
    id: "5",
    title: "Photos",
    type: "Directory",
  },
];

const expandedKeys = ref<Selection>(new Set(["1"]));
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="Files"
        class="min-w-[520px]"
        tree-column="name"
        v-model:expanded-keys="expandedKeys"
      >
        <Table.Header>
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="type">Type</Table.Column>
          <Table.Column id="date">Date Modified</Table.Column>
        </Table.Header>
        <Table.Body :items="data">
          <template #default="item">
            <ExpandableRow :item="item" toggle-aria-label="Toggle row" />
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
