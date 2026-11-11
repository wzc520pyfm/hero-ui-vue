<script setup lang="ts">
import { Description, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField is-disabled :default-value="1024" :min-value="0" name="width">
        <Label>
          Width
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Enter the width in pixels
        </Description>
      </NumberField>
      <NumberField is-disabled :default-value="0.5" :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.1">
        <Label>
          Percentage
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Value must be between 0 and 100
        </Description>
      </NumberField>
    </div>
</template>
