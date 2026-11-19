<script setup lang="ts">
import { DateField, Description, Label, getLocalTimeZone, today } from "@hero-ui-vue/vue";

const current = today(getLocalTimeZone());
</script>
<template>
  <div class="flex flex-col gap-4">
    <DateField is-disabled class="w-[256px]" name="date" :value="current">
      <Label>日期</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <Description>该日期字段已禁用</Description>
    </DateField>
    <DateField is-disabled class="w-[256px]" name="date-empty">
      <Label>日期</Label>
      <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
      </DateField.Group>
      <Description>该日期字段已禁用</Description>
    </DateField>
  </div>
</template>
