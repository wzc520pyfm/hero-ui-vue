<script setup lang="ts">
import { DateField, Description, Label } from "@hero-ui-vue/vue";
import { CalendarIcon, ChevronDownIcon } from "./icons";
</script>
<template>
  <DateField class="w-[256px]" name="date">
        <Label>日期</Label>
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
        <Description>输入日期</Description>
      </DateField>
</template>
