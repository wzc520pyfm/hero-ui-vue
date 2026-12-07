<script setup lang="ts">
import { Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <TimeField class="w-[256px]" name="time">
    <Label>Time</Label>
    <TimeField.Group>
      <TimeField.Input v-slot="{ segment }">
        <TimeField.Segment :segment="segment" />
      </TimeField.Input>
    </TimeField.Group>
  </TimeField>
</template>
