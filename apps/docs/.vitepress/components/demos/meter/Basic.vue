<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>

<template>
  <Meter aria-label="Storage" class="w-64" :value="60" v-bind="$attrs">
    <Label>Storage</Label>
    <Meter.Output />
    <Meter.Track>
      <Meter.Fill />
    </Meter.Track>
  </Meter>
</template>
