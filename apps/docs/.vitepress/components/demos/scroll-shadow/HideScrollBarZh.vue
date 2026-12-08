<script setup lang="ts">
import { ScrollShadow } from "@hero-ui-vue/vue";
const paragraphs = Array.from({ length: 10 });
</script>
<template>
  <div class="w-full p-0 sm:max-w-sm">
    <ScrollShadow hide-scroll-bar class="max-h-[240px] p-4">
      <div class="space-y-4">
        <p v-for="(_, idx) in paragraphs" :key="`scroll-shadow-lorem-content-${idx}`">
          段落 {{ idx + 1 }}：Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus,
          sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.
        </p>
      </div>
    </ScrollShadow>
  </div>
</template>
