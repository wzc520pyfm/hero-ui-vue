<script setup lang="ts">
import { ProgressCircle } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex items-center gap-6">
    <ProgressCircle aria-label="默认" :value="60" color="default">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <ProgressCircle aria-label="强调" :value="60" color="accent">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <ProgressCircle aria-label="成功" :value="60" color="success">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <ProgressCircle aria-label="警告" :value="60" color="warning">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <ProgressCircle aria-label="危险" :value="60" color="danger">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
  </div>
</template>
