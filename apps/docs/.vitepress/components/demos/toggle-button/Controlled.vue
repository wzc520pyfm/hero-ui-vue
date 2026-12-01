<script setup lang="ts">
import { ref } from "vue";
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart, HeartFill } from "./icons";

const isSelected = ref(false);
</script>
<template>
  <div class="flex flex-col gap-4">
    <ToggleButton v-model:is-selected="isSelected">
      <template #default="{ isSelected: selected }">
        <HeartFill v-if="selected" />
        <Heart v-else />
        {{ selected ? "Liked" : "Like" }}
      </template>
    </ToggleButton>
    <p class="text-sm text-muted">
      Status: <span class="font-medium">{{ isSelected ? "Selected" : "Not selected" }}</span>
    </p>
  </div>
</template>
