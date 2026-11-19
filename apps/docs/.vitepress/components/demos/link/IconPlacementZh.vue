<script setup lang="ts">
import { Link } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-3">
    <Link href="#">
      图标在末尾（默认）
      <Link.Icon />
    </Link>
    <Link class="gap-1" href="#">
      <Link.Icon />
      图标在开头
    </Link>
  </div>
</template>
