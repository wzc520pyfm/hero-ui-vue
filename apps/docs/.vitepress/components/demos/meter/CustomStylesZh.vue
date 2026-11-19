<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";
</script>
<template>
  <Meter aria-label="已用存储空间" class="w-64" :value="68">
    <Label class="font-medium text-foreground">已用存储空间</Label>
    <Meter.Output class="text-muted tabular-nums" />
    <Meter.Track class="rounded-full bg-default">
      <Meter.Fill class="rounded-full bg-warning" />
    </Meter.Track>
  </Meter>
</template>
