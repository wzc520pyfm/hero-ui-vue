<script setup lang="ts">
import { Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <NumberField :default-value="100" :min-value="0" name="primary-width" variant="primary">
        <Label>
          主要变体
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <NumberField :default-value="100" :min-value="0" name="secondary-width" variant="secondary">
        <Label>
          次要变体
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </div>
</template>
