<script setup lang="ts">
import { Link } from "@hero-ui-vue/vue";
import { ArrowUpRightFromSquareIcon, GravityLinkIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex flex-col gap-3">
    <Link href="#">外部链接<Link.Icon class="ms-1.5 size-3"><ArrowUpRightFromSquareIcon /></Link.Icon></Link>
    <Link class="gap-1" href="#">前往页面<Link.Icon class="size-3"><GravityLinkIcon /></Link.Icon></Link>
  </div>
</template>
