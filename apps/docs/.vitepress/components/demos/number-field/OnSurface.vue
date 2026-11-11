<script setup lang="ts">
import { Description, Label, NumberField, Surface } from "@hero-ui-vue/vue";
</script>
<template>
    <Surface class="flex w-full max-w-[280px] flex-col gap-4 rounded-3xl p-6">
      <NumberField :default-value="1024" :min-value="0" name="width" variant="secondary">
        <Label>
          Width
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-full" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Enter the width in pixels
        </Description>
      </NumberField>
      <NumberField :default-value="0.5" :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.1" variant="secondary">
        <Label>
          Percentage
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-full" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Value must be between 0 and 100
        </Description>
      </NumberField>
    </Surface>
</template>
