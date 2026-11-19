<script setup lang="ts">
import { Description, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField :default-value="0" :max-value="100" :min-value="0" name="step1" :step="1">
        <Label>
          步长：1
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          每次增减 1
        </Description>
      </NumberField>
      <NumberField :default-value="0" :max-value="100" :min-value="0" name="step5" :step="5">
        <Label>
          步长：5
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          每次增减 5
        </Description>
      </NumberField>
      <NumberField :default-value="0" :max-value="100" :min-value="0" name="step10" :step="10">
        <Label>
          步长：10
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          每次增减 10
        </Description>
      </NumberField>
    </div>
</template>
