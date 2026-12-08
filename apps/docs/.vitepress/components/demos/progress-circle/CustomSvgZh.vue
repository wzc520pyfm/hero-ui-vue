<script setup lang="ts">
import { ProgressCircle } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex items-end gap-6">
    <ProgressCircle aria-label="细圆环" :value="60">
      <ProgressCircle.Track stroke-width="2" viewBox="0 0 36 36">
        <ProgressCircle.TrackCircle cx="18" cy="18" r="17" stroke-width="2" />
        <ProgressCircle.FillCircle cx="18" cy="18" r="17" stroke-width="2" />
      </ProgressCircle.Track>
    </ProgressCircle>

    <ProgressCircle aria-label="默认圆环" :value="60">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>

    <ProgressCircle aria-label="粗圆环" :value="60">
      <ProgressCircle.Track stroke-width="6" viewBox="0 0 36 36">
        <ProgressCircle.TrackCircle cx="18" cy="18" r="15" stroke-width="6" />
        <ProgressCircle.FillCircle cx="18" cy="18" r="15" stroke-width="6" />
      </ProgressCircle.Track>
    </ProgressCircle>
  </div>
</template>
