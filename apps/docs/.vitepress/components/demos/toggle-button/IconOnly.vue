<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart } from "../../icons";
</script>
<template>
  <ToggleButton is-icon-only aria-label="Favorite">
    <Heart />
  </ToggleButton>
</template>
