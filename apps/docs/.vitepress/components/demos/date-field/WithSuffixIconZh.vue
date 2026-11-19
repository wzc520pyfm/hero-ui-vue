<script setup lang="ts">
import { DateField, Label } from "@hero-ui-vue/vue";
import { CalendarIcon } from "./icons";
</script>
<template>
  <DateField class="w-[256px]" name="date">
        <Label>日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
          <DateField.Suffix>
            <CalendarIcon class="size-4 text-muted" />
          </DateField.Suffix>
        </DateField.Group>
      </DateField>
</template>
