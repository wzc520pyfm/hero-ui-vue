<script setup lang="ts">
import { Meter } from "@hero-ui-vue/vue";
</script>

<template>
  <Meter aria-label="Storage usage" :value="45" class="w-64">
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
</template>
