<script setup lang="ts">
import { computed, ref } from "vue";
import { Pagination } from "@hero-ui-vue/vue";

const page = ref(1);
const totalPages = 12;
const itemsPerPage = 10;
const totalItems = 120;

function getPageNumbers(page: number, totalPages: number) {
  const pages: (number | "ellipsis")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push("ellipsis");
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}

const pageNumbers = computed(() => getPageNumbers(page.value, totalPages));
const startItem = computed(() => (page.value - 1) * itemsPerPage + 1);
const endItem = computed(() => Math.min(page.value * itemsPerPage, totalItems));
</script>
<template>
  <Pagination class="w-full">
    <Pagination.Summary>
      Showing {{ startItem }}-{{ endItem }} of {{ totalItems }} results
    </Pagination.Summary>
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous :is-disabled="page === 1" @press="page -= 1">
          <Pagination.PreviousIcon />
          <span>Previous</span>
        </Pagination.Previous>
      </Pagination.Item>
      <template v-for="(p, i) in pageNumbers" :key="p === 'ellipsis' ? `ellipsis-${i}` : p">
        <Pagination.Item v-if="p === 'ellipsis'">
          <Pagination.Ellipsis />
        </Pagination.Item>
        <Pagination.Item v-else>
          <Pagination.Link :is-active="p === page" @press="page = p">
            {{ p }}
          </Pagination.Link>
        </Pagination.Item>
      </template>
      <Pagination.Item>
        <Pagination.Next :is-disabled="page === totalPages" @press="page += 1">
          <span>Next</span>
          <Pagination.NextIcon />
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.Content>
  </Pagination>
</template>
