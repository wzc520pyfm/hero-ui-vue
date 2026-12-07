<script setup lang="ts">
import { Breadcrumbs } from "@hero-ui-vue/vue";
</script>

<template>
  <!-- React `render={(props) => <ol {...props} data-custom="foo" />}` maps to `as` plus fallthrough attributes. -->
  <Breadcrumbs as="ol" data-custom="foo">
    <Breadcrumbs.Item as="li" data-custom="bar">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item as="li" data-custom="bar">Products</Breadcrumbs.Item>
    <Breadcrumbs.Item as="li" data-custom="bar">Electronics</Breadcrumbs.Item>
    <Breadcrumbs.Item as="li" data-custom="bar">Laptop</Breadcrumbs.Item>
  </Breadcrumbs>
</template>
