<script setup lang="ts">
import { Card, ScrollShadow } from "@hero-ui-vue/vue";
</script>
<template>
  <ScrollShadow class="p-2" orientation="horizontal">
    <div class="flex flex-row gap-4">
      <Card v-for="idx in 8" :key="idx" class="min-w-[200px] p-3" variant="transparent">
        <Card.Title class="text-sm">Bridging the Future</Card.Title>
        <Card.Description class="text-xs">Today, 6:30 PM</Card.Description>
      </Card>
    </div>
  </ScrollShadow>
</template>
