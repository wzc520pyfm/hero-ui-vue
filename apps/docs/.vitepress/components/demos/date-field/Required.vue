<script setup lang="ts">
import { DateField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
      <DateField is-required class="w-[256px]" name="date">
        <Label>Date</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
      </DateField>
      <DateField is-required class="w-[256px]" name="start-date">
        <Label>Start date</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>Required field</Description>
      </DateField>
  </div>
</template>
