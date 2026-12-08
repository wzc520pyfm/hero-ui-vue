<script setup lang="ts">
import { ref } from "vue";
import { Table, type Selection } from "@hero-ui-vue/vue";
import ExpandableRow, { type FileRow } from "./ExpandableRow.vue";

const data: FileRow[] = [
  {
    children: [
      {
        children: [
          { children: [], date: "7/10/2025", id: "3", title: "周报", type: "文件" },
          { children: [], date: "8/20/2025", id: "4", title: "预算", type: "文件" },
        ],
        date: "8/2/2025",
        id: "2",
        title: "项目",
        type: "文件夹",
      },
    ],
    date: "10/20/2025",
    id: "1",
    title: "文档",
    type: "文件夹",
  },
  {
    children: [
      { children: [], date: "1/23/2026", id: "6", title: "图片 1", type: "文件" },
      { children: [], date: "2/3/2026", id: "7", title: "图片 2", type: "文件" },
    ],
    date: "2/3/2026",
    id: "5",
    title: "照片",
    type: "文件夹",
  },
];

const expandedKeys = ref<Selection>(new Set(["1"]));
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="文件"
        class="min-w-[520px]"
        tree-column="name"
        v-model:expanded-keys="expandedKeys"
      >
        <Table.Header>
          <Table.Column id="name" is-row-header>姓名</Table.Column>
          <Table.Column id="type">类型</Table.Column>
          <Table.Column id="date">修改日期</Table.Column>
        </Table.Header>
        <Table.Body :items="data">
          <template #default="item">
            <ExpandableRow :item="item" toggle-aria-label="切换行" />
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
