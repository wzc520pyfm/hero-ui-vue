<script setup lang="ts">
import { computed, ref } from "vue";
import { Pagination } from "@hero-ui-vue/vue";

const page = ref(1);
const totalPages = 10;
const itemsPerPage = 5;
const totalItems = 50;
const startItem = computed(() => (page.value - 1) * itemsPerPage + 1);
const endItem = computed(() => Math.min(page.value * itemsPerPage, totalItems));
</script>
<template>
  <Pagination class="w-full">
    <Pagination.Summary>
      {{ startItem }} to {{ endItem }} of {{ totalItems }} invoices
    </Pagination.Summary>
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous :is-disabled="page === 1" @press="page -= 1">
          <Pagination.PreviousIcon />
          <span>Prev</span>
        </Pagination.Previous>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Next :is-disabled="page === totalPages" @press="page += 1">
          <span>Next</span>
          <Pagination.NextIcon />
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.Content>
  </Pagination>
</template>
