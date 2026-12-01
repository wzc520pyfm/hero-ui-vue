<script setup lang="ts">
import { ToggleButton } from "@hero-ui-vue/vue";
import { Heart } from "./icons";
</script>
<template>
  <div class="flex items-center gap-3">
    <ToggleButton>
      <Heart />
      默认
    </ToggleButton>
    <ToggleButton variant="ghost">
      <Heart />
      幽灵
    </ToggleButton>
  </div>
</template>
