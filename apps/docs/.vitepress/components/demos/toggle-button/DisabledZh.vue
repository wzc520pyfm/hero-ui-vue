<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart, HeartFill } from "./icons";
</script>
<template>
  <div class="flex items-center gap-3">
    <ToggleButton is-disabled>
      <Heart />
      点赞
    </ToggleButton>
    <ToggleButton is-disabled default-selected>
      <HeartFill />
      点赞
    </ToggleButton>
  </div>
</template>
