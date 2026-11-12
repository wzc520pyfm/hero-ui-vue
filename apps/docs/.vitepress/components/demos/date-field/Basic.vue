<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <DateField locale="en-US" :should-force-leading-zeros="true">
    <Label>Birth date</Label>
    <DateField.Group>
      <DateField.Input v-slot="{ segment }">
        <DateField.Segment :segment="segment" />
      </DateField.Input>
    </DateField.Group>
  </DateField>
</template>
