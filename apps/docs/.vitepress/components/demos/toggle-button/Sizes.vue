<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart } from "./icons";
</script>
<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center gap-3">
      <ToggleButton size="sm">
        <Heart />
        Small
      </ToggleButton>
      <ToggleButton size="md">
        <Heart />
        Medium
      </ToggleButton>
      <ToggleButton size="lg">
        <Heart />
        Large
      </ToggleButton>
    </div>
    <div class="flex items-center gap-3">
      <ToggleButton is-icon-only aria-label="Like" size="sm">
        <Heart />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Like" size="md">
        <Heart />
      </ToggleButton>
      <ToggleButton is-icon-only aria-label="Like" size="lg">
        <Heart />
      </ToggleButton>
    </div>
  </div>
</template>
