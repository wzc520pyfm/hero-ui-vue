<script setup lang="ts">
import { ProgressBar } from "@hero-ui-vue/vue";
</script>

<template>
  <ProgressBar aria-label="Loading progress" :value="45" class="w-96">
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
