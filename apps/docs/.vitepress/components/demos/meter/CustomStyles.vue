<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";
</script>

<template>
  <Meter :value="60" class="w-96 gap-2">
    <Label>Storage</Label>
    <Meter.Output />
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
</template>
