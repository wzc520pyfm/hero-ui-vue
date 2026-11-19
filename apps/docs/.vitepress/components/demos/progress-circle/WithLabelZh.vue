<script setup lang="ts">
import { Label, ProgressCircle } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex items-center gap-3">
    <ProgressCircle aria-label="加载中" :value="75">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
    <Label>已完成 75%</Label>
  </div>
</template>
