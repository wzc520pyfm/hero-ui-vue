<script setup lang="ts">
import { Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <NumberField class="w-full max-w-64" :default-value="1024" :min-value="0" name="width" data-custom="foo">
      <Label>
        Width
      </Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input class="w-[120px]" />
        <NumberField.IncrementButton />
      </NumberField.Group>
    </NumberField>
</template>
