<script setup lang="ts">
import { ToggleButton, type ToggleButtonSize, type ToggleButtonVariant } from "@hero-ui-vue/vue";
import { Heart } from "./icons";

defineProps<{
  variant?: ToggleButtonVariant;
  size?: ToggleButtonSize;
  isDisabled?: boolean;
}>();
</script>
<template>
  <ToggleButton v-bind="$props">
    <Heart />
    点赞
  </ToggleButton>
</template>
