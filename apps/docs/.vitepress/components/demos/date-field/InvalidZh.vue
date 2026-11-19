<script setup lang="ts">
import { DateField, FieldError, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
      <DateField is-required class="w-[256px]" name="date" is-invalid>
        <Label>日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <FieldError>请输入有效日期</FieldError>
      </DateField>
      <DateField class="w-[256px]" name="invalid-date" is-invalid>
        <Label>日期</Label>
        <DateField.Group>
        <DateField.Input v-slot="{ segment }">
          <DateField.Segment :segment="segment" />
        </DateField.Input>
        </DateField.Group>
        <FieldError>日期须为将来</FieldError>
      </DateField>
  </div>
</template>
