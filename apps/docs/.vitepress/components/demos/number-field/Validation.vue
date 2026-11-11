<script setup lang="ts">
import { FieldError, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField is-invalid is-required :min-value="0" name="quantity" :value="-5">
        <Label>
          Quantity
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <FieldError>
          Quantity must be greater than or equal to 0
        </FieldError>
      </NumberField>
      <NumberField is-invalid :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.1" :value="1.5">
        <Label>
          Percentage
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <FieldError>
          Percentage must be between 0 and 100
        </FieldError>
      </NumberField>
    </div>
</template>
