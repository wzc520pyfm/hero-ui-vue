<script setup lang="ts">
import { ScrollShadow } from "@hero-ui-vue/vue";
const paragraphs = Array.from({ length: 8 });
</script>
<template>
  <div class="flex w-full flex-col gap-6 sm:max-w-sm">
    <ScrollShadow class="max-h-[160px] p-4" size="sm">
      <div class="space-y-4"><p v-for="(_, idx) in paragraphs" :key="idx">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.</p></div>
    </ScrollShadow>
    <ScrollShadow class="max-h-[160px] p-4" size="lg">
      <div class="space-y-4"><p v-for="(_, idx) in paragraphs" :key="idx">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.</p></div>
    </ScrollShadow>
  </div>
</template>
