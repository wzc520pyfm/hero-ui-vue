<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart } from "./icons";
</script>
<template>
  <div class="flex items-center gap-3">
    <ToggleButton>
      <Heart />
      Default
    </ToggleButton>
    <ToggleButton variant="ghost">
      <Heart />
      Ghost
    </ToggleButton>
  </div>
</template>
