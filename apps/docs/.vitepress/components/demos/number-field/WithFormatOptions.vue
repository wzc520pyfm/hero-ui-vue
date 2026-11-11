<script setup lang="ts">
import { Description, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField :default-value="99" :min-value="0" name="currency-eur" :format-options="{ currency: 'EUR', currencySign: 'accounting', style: 'currency' }">
        <Label>
          Currency (EUR - Accounting)
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Accounting format with EUR currency
        </Description>
      </NumberField>
      <NumberField :default-value="99.99" :min-value="0" name="currency-usd" :format-options="{ currency: 'USD', style: 'currency' }">
        <Label>
          Currency (USD)
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Standard USD currency format
        </Description>
      </NumberField>
      <NumberField :default-value="0.5" :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.01">
        <Label>
          Percentage
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Percentage format (0-1, where 0.5 = 50%)
        </Description>
      </NumberField>
      <NumberField :default-value="1234.56" :min-value="0" name="decimal" :format-options="{ maximumFractionDigits: 2, minimumFractionDigits: 2, style: 'decimal' }">
        <Label>
          Decimal (2 decimal places)
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Decimal format with 2 decimal places
        </Description>
      </NumberField>
      <NumberField :default-value="1000" :min-value="0" name="unit" :format-options="{ style: 'unit', unit: 'kilogram', unitDisplay: 'short' }">
        <Label>
          Unit (Kilograms)
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Unit format with kilograms
        </Description>
      </NumberField>
    </div>
</template>
