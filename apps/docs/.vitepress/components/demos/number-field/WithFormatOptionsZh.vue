<script setup lang="ts">
import { Description, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField :default-value="99" :min-value="0" name="currency-eur" :format-options="{ currency: 'EUR', currencySign: 'accounting', style: 'currency' }">
        <Label>
          货币（EUR - 会计格式）
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          欧元会计记账格式
        </Description>
      </NumberField>
      <NumberField :default-value="99.99" :min-value="0" name="currency-usd" :format-options="{ currency: 'USD', style: 'currency' }">
        <Label>
          货币（USD）
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          标准美元货币格式
        </Description>
      </NumberField>
      <NumberField :default-value="0.5" :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.01">
        <Label>
          百分比
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          百分比格式（0–1，0.5 表示 50%）
        </Description>
      </NumberField>
      <NumberField :default-value="1234.56" :min-value="0" name="decimal" :format-options="{ maximumFractionDigits: 2, minimumFractionDigits: 2, style: 'decimal' }">
        <Label>
          小数（保留 2 位）
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          保留 2 位小数格式
        </Description>
      </NumberField>
      <NumberField :default-value="1000" :min-value="0" name="unit" :format-options="{ style: 'unit', unit: 'kilogram', unitDisplay: 'short' }">
        <Label>
          单位（千克）
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          千克单位格式
        </Description>
      </NumberField>
    </div>
</template>
