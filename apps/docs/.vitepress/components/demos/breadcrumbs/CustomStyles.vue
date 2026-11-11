<script setup lang="ts">
import { Breadcrumbs } from "@hero-ui-vue/vue";
</script>
<template>
  <Breadcrumbs class="rounded-lg bg-default-soft px-3 py-2">
    <Breadcrumbs.Item class="text-muted hover:text-accent" href="#">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item class="text-muted hover:text-accent" href="#">Products</Breadcrumbs.Item>
    <Breadcrumbs.Item class="font-medium text-foreground">Laptop</Breadcrumbs.Item>
  </Breadcrumbs>
</template>
