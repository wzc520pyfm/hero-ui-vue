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
        {{ selected ? "已点赞" : "点赞" }}
      </template>
    </ToggleButton>
    <p class="text-sm text-muted">
      状态：<span class="font-medium">{{ isSelected ? "已选" : "未选" }}</span>
    </p>
  </div>
</template>
