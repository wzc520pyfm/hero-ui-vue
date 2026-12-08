<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex w-64 flex-col gap-6">
    <Meter color="success" size="sm" :value="40">
      <Label>小</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
    <Meter color="accent" size="md" :value="60">
      <Label>中</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
    <Meter color="warning" size="lg" :value="80">
      <Label>大</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  </div>
</template>
