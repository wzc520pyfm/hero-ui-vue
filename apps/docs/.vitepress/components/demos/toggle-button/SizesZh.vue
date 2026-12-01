<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center gap-3">
      <ToggleButton size="sm">
        <Heart />
        小
      </ToggleButton>
      <ToggleButton size="md">
        <Heart />
        中
      </ToggleButton>
      <ToggleButton size="lg">
        <Heart />
        大
      </ToggleButton>
    </div>
    <div class="flex items-center gap-3">
      <ToggleButton is-icon-only aria-label="点赞" size="sm">
        <Heart />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="点赞" size="md">
        <Heart />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="点赞" size="lg">
        <Heart />
      </ToggleButton>
    </div>
  </div>
</template>
