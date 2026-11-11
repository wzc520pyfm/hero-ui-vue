<script setup lang="ts">
import { ref } from "vue";
import { Card, ScrollShadow } from "@hero-ui-vue/vue";
const verticalState = ref("unknown");
const horizontalState = ref("unknown");
const paragraphs = Array.from({ length: 10 });
</script>
<template>
  <div class="flex w-full flex-col gap-6">
    <div class="flex flex-col gap-2">
      <div class="rounded bg-default p-4">
        <p class="text-sm font-semibold">Vertical Shadow State: {{ verticalState }}</p>
      </div>
      <ScrollShadow class="max-h-[200px] max-w-sm p-4" @visibility-change="verticalState = $event">
        <div class="space-y-4"><p v-for="(_, idx) in paragraphs" :key="idx">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.</p></div>
      </ScrollShadow>
    </div>
    <div class="flex flex-col gap-2">
      <div class="rounded bg-default p-4">
        <p class="text-sm font-semibold">Horizontal Shadow State: {{ horizontalState }}</p>
      </div>
      <ScrollShadow class="p-4" orientation="horizontal" @visibility-change="horizontalState = $event">
        <div class="flex flex-row gap-4">
          <Card v-for="idx in 8" :key="idx" class="min-w-[200px] p-3" variant="transparent">
            <Card.Title class="text-sm">Bridging the Future</Card.Title>
            <Card.Description class="text-xs">Today, 6:30 PM</Card.Description>
          </Card>
        </div>
      </ScrollShadow>
    </div>
  </div>
</template>
