<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
import { CalendarIcon } from "./icons";
</script>
<template>
  <DateField class="w-[256px]" name="date">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Prefix>
            <CalendarIcon class="size-4 text-muted" />
          </DateField.Prefix>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
      </DateField>
</template>
