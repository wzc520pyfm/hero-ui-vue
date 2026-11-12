<script setup lang="ts">
import { ref } from "vue";
import { Label, Time, TimeField } from "@hero-ui-vue/vue";

const value = ref(new Time(9, 30, 0));
</script>
<template>
  <TimeField
    v-model="value"
    locale="en-US"
    granularity="second"
    :hour-cycle="24"
    :should-force-leading-zeros="true"
  >
    <Label>Start time</Label>
    <TimeField.Group>
      <TimeField.Input v-slot="{ segment }">
        <TimeField.Segment :segment="segment" />
      </TimeField.Input>
    </TimeField.Group>
  </TimeField>
</template>
