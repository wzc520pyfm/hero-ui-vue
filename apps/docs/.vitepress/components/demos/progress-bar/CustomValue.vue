<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";

const formatOptions = { style: "currency", currency: "USD" } as const;
</script>

<template>
  <ProgressBar :format-options="formatOptions" :max-value="1000" :min-value="0" :value="750" class="w-96">
    <Label>Revenue</Label>
    <ProgressBar.Output />
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
