<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex w-64 flex-col gap-6">
    <ProgressBar aria-label="小" size="sm" :value="40">
      <Label>小</Label>
      <ProgressBar.Output />
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
    <ProgressBar aria-label="中" size="md" :value="60">
      <Label>中</Label>
      <ProgressBar.Output />
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
    <ProgressBar aria-label="大" size="lg" :value="80">
      <Label>大</Label>
      <ProgressBar.Output />
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  </div>
</template>
