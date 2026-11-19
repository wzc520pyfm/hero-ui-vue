<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";
</script>

<template>
  <ProgressBar is-indeterminate class="w-96">
    <Label>加载中…</Label>
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
