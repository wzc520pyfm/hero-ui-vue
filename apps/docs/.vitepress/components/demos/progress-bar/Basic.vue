<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>

<template>
  <ProgressBar aria-label="Loading" class="w-64" :value="60" v-bind="$attrs">
    <Label>Loading</Label>
    <ProgressBar.Output />
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
