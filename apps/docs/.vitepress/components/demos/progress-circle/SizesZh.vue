<script setup lang="ts">
import { ProgressCircle } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex items-center gap-6">
    <ProgressCircle aria-label="小" :value="40" size="sm">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <ProgressCircle aria-label="中" :value="60" size="md">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <ProgressCircle aria-label="大" :value="80" size="lg">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
  </div>
</template>
