<script setup lang="ts">
import { CloseButton } from "@hero-ui-vue/vue";
import { Xmark } from "../../icons";
</script>
<template>
  <CloseButton aria-label="Close">
    <Xmark :width="14" :height="14" />
  </CloseButton>
</template>
