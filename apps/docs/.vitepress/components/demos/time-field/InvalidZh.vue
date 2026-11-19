<script setup lang="ts">
import { FieldError, Label, TimeField } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField is-invalid is-required class="w-[256px]" name="time">
      <Label>时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <FieldError>请输入有效时间</FieldError>
    </TimeField>
    <TimeField is-invalid class="w-[256px]" name="invalid-time">
      <Label>时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <FieldError>时间须在工作时间内</FieldError>
    </TimeField>
  </div>
</template>
