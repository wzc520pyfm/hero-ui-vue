<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, Label, NumberField } from "@hero-ui-vue/vue";

const value = ref(1024);
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField v-model="value" :min-value="0" name="width">
        <Label>
          Width
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          Current value: 
          {{ value }}
        </Description>
      </NumberField>
      <div class="flex gap-2">
        <Button variant="tertiary" @press="() => (value = 0)">
          Reset to 0
        </Button>
        <Button variant="tertiary" @press="() => (value = 2048)">
          Set to 2048
        </Button>
      </div>
    </div>
</template>
