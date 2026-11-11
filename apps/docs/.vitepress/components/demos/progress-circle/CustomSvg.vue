<script setup lang="ts">
import { ProgressCircle } from "@hero-ui-vue/vue";
</script>

<template>
  <ProgressCircle aria-label="Loading" :value="70">
    <ProgressCircle.Track>
      <ProgressCircle.TrackCircle stroke-width="6" />
      <ProgressCircle.FillCircle stroke-width="6" />
    </ProgressCircle.Track>
  </ProgressCircle>
</template>
