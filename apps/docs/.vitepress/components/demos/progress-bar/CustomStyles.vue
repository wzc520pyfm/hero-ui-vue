<script setup lang="ts">
import { Label, ProgressBar } from "@hero-ui-vue/vue";
</script>
<template>
  <ProgressBar aria-label="Upload progress" class="w-64" :value="45">
    <Label class="font-medium text-foreground">Uploading resume.pdf</Label>
    <ProgressBar.Output class="text-xs text-muted tabular-nums" />
    <ProgressBar.Track class="rounded-full bg-default">
      <ProgressBar.Fill class="rounded-full bg-accent" />
    </ProgressBar.Track>
  </ProgressBar>
</template>
