<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Bookmark, Heart } from "./icons";
</script>
<template>
  <div class="flex items-center gap-3">
    <ToggleButton is-icon-only aria-label="Like">
      <Heart />
    </ToggleButton>
    <ToggleButton is-icon-only aria-label="Bookmark" variant="ghost">
      <Bookmark />
    </ToggleButton>
  </div>
</template>
