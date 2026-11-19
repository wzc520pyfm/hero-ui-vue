<script setup lang="ts">
import { Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official render maps to `as` plus data-custom. The default element stays a div. -->
  <TimeField as="div" class="w-[256px]" name="time" data-custom="foo">
    <Label>Time</Label>
    <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
  </TimeField>
</template>
