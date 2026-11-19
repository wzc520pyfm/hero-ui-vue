<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
import { CalendarIcon, ChevronDownIcon } from "./icons";
</script>
<template>
  <div class="w-[400px] space-y-4">
      <DateField class="w-full" name="date" full-width>
        <Label>Date</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
      </DateField>
      <DateField class="w-full" name="date-icons" full-width>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Prefix>
            <CalendarIcon class="size-4 text-muted" />
          </DateField.Prefix>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
          <DateField.Suffix>
            <ChevronDownIcon class="size-4 text-muted" />
          </DateField.Suffix>
        </DateField.Group>
      </DateField>
  </div>
</template>
