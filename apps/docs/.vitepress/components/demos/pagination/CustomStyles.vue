<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@hero-ui-vue/vue";

const page = ref(2);
const linkClass = "text-muted hover:bg-surface hover:text-foreground";
const activeClass = "bg-accent text-accent-foreground hover:bg-accent-hover";
</script>
<template>
  <Pagination class="justify-center">
    <Pagination.Content class="gap-1 rounded-xl bg-default p-1">
      <Pagination.Item>
        <Pagination.Previous
          :class="linkClass"
          :is-disabled="page === 1"
          @press="page -= 1"
        >
          <Pagination.PreviousIcon />
        </Pagination.Previous>
      </Pagination.Item>
      <Pagination.Item v-for="p in 3" :key="p">
        <Pagination.Link
          :class="p === page ? activeClass : linkClass"
          :is-active="p === page"
          @press="page = p"
        >
          {{ p }}
        </Pagination.Link>
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Next
          :class="linkClass"
          :is-disabled="page === 3"
          @press="page += 1"
        >
          <Pagination.NextIcon />
        </Pagination.Next>
      </Pagination.Item>
    </Pagination.Content>
  </Pagination>
</template>
