<script setup lang="ts">
import { Card } from "@hero-ui-vue/vue";
</script>
<template>
  <Card class="w-[320px] overflow-hidden">
    <img alt="Hero preview" class="h-40 w-full object-cover" src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/cherries.jpeg" />
    <Card.Header>
      <Card.Title>With images</Card.Title>
      <Card.Description>Cards can host media as plain children beside the compound slots.</Card.Description>
    </Card.Header>
  </Card>
</template>
