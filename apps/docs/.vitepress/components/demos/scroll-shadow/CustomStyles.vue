<script setup lang="ts">
import { ScrollShadow } from "@hero-ui-vue/vue";
const paragraphs = Array.from({ length: 8 });
</script>
<template>
  <ScrollShadow class="max-h-[200px] max-w-sm rounded-2xl border p-4">
    <div class="space-y-4"><p v-for="(_, idx) in paragraphs" :key="idx">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.</p></div>
  </ScrollShadow>
</template>
