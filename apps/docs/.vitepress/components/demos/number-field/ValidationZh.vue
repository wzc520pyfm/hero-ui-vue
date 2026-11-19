<script setup lang="ts">
import { FieldError, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField is-invalid is-required :min-value="0" name="quantity" :value="-5">
        <Label>
          数量
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <FieldError>
          数量必须大于或等于 0
        </FieldError>
      </NumberField>
      <NumberField is-invalid :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.1" :value="1.5">
        <Label>
          百分比
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <FieldError>
          百分比必须在 0 到 100 之间
        </FieldError>
      </NumberField>
    </div>
</template>
