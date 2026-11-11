<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@hero-ui-vue/vue";

const sizes = ["sm", "md", "lg"] as const;
const pages = {
  sm: ref(1),
  md: ref(1),
  lg: ref(1),
};
const totalPages = 3;
</script>
<template>
  <div class="flex flex-col gap-6">
    <div v-for="size in sizes" :key="size" class="flex flex-col gap-2">
      <span class="text-xs font-medium text-muted capitalize">{{ size }}</span>
      <Pagination class="justify-center" :size="size">
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous :is-disabled="pages[size].value === 1" @press="pages[size].value -= 1">
              <Pagination.PreviousIcon />
              <span>Previous</span>
            </Pagination.Previous>
          </Pagination.Item>
          <Pagination.Item v-for="p in totalPages" :key="p">
            <Pagination.Link :is-active="p === pages[size].value" @press="pages[size].value = p">
              {{ p }}
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next :is-disabled="pages[size].value === totalPages" @press="pages[size].value += 1">
              <span>Next</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </div>
  </div>
</template>
