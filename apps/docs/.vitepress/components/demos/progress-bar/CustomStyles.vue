<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";
</script>

<template>
  <ProgressBar :value="60" class="w-96 gap-2">
    <Label>Loading</Label>
    <ProgressBar.Output />
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
