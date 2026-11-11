<script setup lang="ts">
import { ref } from "vue";
import { CloseButton } from "@hero-ui-vue/vue";
const visible = ref(true);
</script>
<template>
  <div v-if="visible" class="flex items-center gap-3 rounded-lg bg-surface p-3">
    <span>Dismissible message</span>
    <CloseButton @press="visible = false" />
  </div>
  <button v-else class="text-sm underline" @click="visible = true">Show again</button>
</template>
