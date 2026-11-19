<script setup lang="ts">
import { DateField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
      <DateField class="w-[256px]" name="date">
        <Label>出生日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>输入出生日期</Description>
      </DateField>
      <DateField class="w-[256px]" name="appointment-date">
        <Label>预约日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>输入预约日期</Description>
      </DateField>
  </div>
</template>
