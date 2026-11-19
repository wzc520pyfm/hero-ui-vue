<script setup lang="ts">
import { Breadcrumbs } from "@hero-ui-vue/vue";
</script>

<template>
  <Breadcrumbs as="ol" data-custom="foo">
    <Breadcrumbs.Item as="li" data-custom="bar" href="#">首页</Breadcrumbs.Item>
    <Breadcrumbs.Item as="li" data-custom="bar" href="#">产品</Breadcrumbs.Item>
    <Breadcrumbs.Item as="li" data-custom="bar" href="#">电子产品</Breadcrumbs.Item>
    <Breadcrumbs.Item as="li" data-custom="bar">笔记本电脑</Breadcrumbs.Item>
  </Breadcrumbs>
</template>
