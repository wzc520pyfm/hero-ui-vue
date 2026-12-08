<script setup lang="ts">
import { ProgressBar } from "@hero-ui-vue/vue";
</script>

<template>
  <ProgressBar aria-label="Loading progress" class="w-64" :value="45">
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
