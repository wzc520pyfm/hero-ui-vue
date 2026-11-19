<script setup lang="ts">
import { DateField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
      <DateField is-required class="w-[256px]" name="date">
        <Label>日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
      </DateField>
      <DateField is-required class="w-[256px]" name="start-date">
        <Label>开始日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <Description>必填项</Description>
      </DateField>
  </div>
</template>
