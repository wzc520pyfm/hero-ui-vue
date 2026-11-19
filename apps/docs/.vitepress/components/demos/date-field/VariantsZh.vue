<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
      <DateField class="w-[256px]" name="primary-date">
        <Label>主要变体</Label>
        <DateField.Group variant="primary">
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
      </DateField>
      <DateField class="w-[256px]" name="secondary-date">
        <Label>次要变体</Label>
        <DateField.Group variant="secondary">
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
      </DateField>
  </div>
</template>
