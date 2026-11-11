<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@hero-ui-vue/vue";
import { ChevronLeft, ChevronRight } from "../../icons";

const page = ref(1);
const totalPages = 3;
</script>
<template>
  <Pagination class="justify-center">
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous :is-disabled="page === 1" @press="page -= 1">
          <Pagination.PreviousIcon>
            <ChevronLeft />
          </Pagination.PreviousIcon>
          <span>Back</span>
        </Pagination.Previous>
      </Pagination.Item>
      <Pagination.Item v-for="p in totalPages" :key="p">
        <Pagination.Link :is-active="p === page" @press="page = p">
          {{ p }}
        </Pagination.Link>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Next :is-disabled="page === totalPages" @press="page += 1">
          <span>Forward</span>
          <Pagination.NextIcon>
            <ChevronRight />
          </Pagination.NextIcon>
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.Content>
  </Pagination>
</template>
