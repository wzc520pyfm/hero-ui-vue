<script setup lang="ts">
import { Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <TimeField locale="en-US" :hour-cycle="24" :should-force-leading-zeros="true">
    <Label>Meeting time</Label>
    <TimeField.Group>
      <TimeField.Input v-slot="{ segment }">
        <TimeField.Segment :segment="segment" />
      </TimeField.Input>
    </TimeField.Group>
  </TimeField>
</template>
