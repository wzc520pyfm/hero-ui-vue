<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <DateField class="w-64" name="due-date">
    <Label>截止日期</Label>
    <DateField.Group class="rounded-xl border border-border/80 bg-default shadow-sm" variant="secondary">
      <DateField.Input v-slot="{ segment }">
        <DateField.Segment :segment="segment" />
      </DateField.Input>
    </DateField.Group>
  </DateField>
</template>
