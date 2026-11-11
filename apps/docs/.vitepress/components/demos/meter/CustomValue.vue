<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";

const formatOptions = { style: "currency", currency: "USD" } as const;
</script>

<template>
  <Meter :format-options="formatOptions" :max-value="1000" :min-value="0" :value="750" class="w-96">
    <Label>Revenue</Label>
    <Meter.Output />
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
</template>
