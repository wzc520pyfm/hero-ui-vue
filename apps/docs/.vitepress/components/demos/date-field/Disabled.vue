<script setup lang="ts">
import { DateField, Description, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const current = today(getLocalTimeZone());
</script>
<template>
  <div class="flex flex-col gap-4">
    <DateField is-disabled class="w-[256px]" name="date" :value="current">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <Description>This date field is disabled</Description>
    </DateField>
    <DateField is-disabled class="w-[256px]" name="date-empty">
      <Label>Date</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <Description>This date field is disabled</Description>
    </DateField>
  </div>
</template>
