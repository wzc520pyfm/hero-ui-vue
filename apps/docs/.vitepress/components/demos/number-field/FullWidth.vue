<script setup lang="ts">
import { Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="w-[400px] space-y-4">
      <NumberField full-width :default-value="1024" :min-value="0" name="width">
        <Label>
          Width
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </div>
</template>
