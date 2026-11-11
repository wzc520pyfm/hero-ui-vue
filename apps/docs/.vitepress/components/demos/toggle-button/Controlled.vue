<script setup lang="ts">
import { ref } from "vue";
import { ToggleButton } from "@hero-ui-vue/vue";
const isSelected = ref(false);
</script>
<template>
  <div class="flex items-center gap-3">
    <ToggleButton v-model:is-selected="isSelected">
      {{ isSelected ? "Selected" : "Not selected" }}
    </ToggleButton>
    <span class="text-sm opacity-70">{{ isSelected }}</span>
  </div>
</template>
