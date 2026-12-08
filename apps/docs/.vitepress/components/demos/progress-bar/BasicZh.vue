<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>

<template>
  <ProgressBar aria-label="加载中" class="w-64" :value="60" v-bind="$attrs">
    <Label>加载中</Label>
    <ProgressBar.Output />
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
  </ProgressBar>
</template>
