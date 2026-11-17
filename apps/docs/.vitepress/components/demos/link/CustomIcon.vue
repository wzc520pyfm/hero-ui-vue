<script setup lang="ts">
import { Link } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-3">
    <Link href="#">
      External link
      <Link.Icon class="ms-1.5 size-3">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M5 11 11 5M7 5h4v4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </Link.Icon>
    </Link>
    <Link class="gap-1" href="#">
      Go to page
      <Link.Icon class="size-3">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M7 4H4.5A1.5 1.5 0 0 0 3 5.5v6A1.5 1.5 0 0 0 4.5 13h6A1.5 1.5 0 0 0 12 11.5V9" stroke-linecap="round" />
          <path d="M9 3h4v4M13 3 7.5 8.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </Link.Icon>
    </Link>
  </div>
</template>
