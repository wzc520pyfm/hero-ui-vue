<script setup lang="ts">
import { Meter } from "@hero-ui-vue/vue";
</script>

<template>
  <Meter aria-label="存储空间用量" :value="45" class="w-96">
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
</template>
