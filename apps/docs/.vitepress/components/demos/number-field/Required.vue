<script setup lang="ts">
import { Description, Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField is-required :min-value="0" name="quantity">
        <Label>
          Quantity
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <NumberField is-required :default-value="1" :max-value="10" :min-value="1" name="rating">
        <Label>
          Rating
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Rate from 1 to 10
        </Description>
      </NumberField>
    </div>
</template>
