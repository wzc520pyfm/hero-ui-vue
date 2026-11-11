<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Description, FieldError, Form, Label, NumberField, Spinner } from "@hero-ui-vue/vue";

const value = ref(undefined);
const isSubmitting = ref(false);
const STOCK_AVAILABLE = 3;
const isOutOfStock = computed(() => value.value !== undefined && value.value > STOCK_AVAILABLE);
const handleSubmit = (e: Event) => {
  e.preventDefault();
  if (value.value === undefined || value.value === null || value.value < 1 || value.value > STOCK_AVAILABLE) {
    return;
  }
  isSubmitting.value = true;
  setTimeout(() => {
    console.log("Order submitted:", {
      quantity: value.value
    });
    value.value = undefined;
    isSubmitting.value = false;
  }, 1500);
};
</script>
<template>
    <Form class="flex w-[280px] flex-col gap-4" @submit="handleSubmit">
      <NumberField v-model="value" is-required :is-invalid="isOutOfStock" :max-value="5" :min-value="1" name="quantity">
        <Label>
          Order quantity
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <FieldError v-if="isOutOfStock">
          Only 
          {{ STOCK_AVAILABLE }}
           items left in stock
        </FieldError>
        <Description v-else>
          Only 
          {{ STOCK_AVAILABLE }}
           items available
        </Description>
      </NumberField>
      <Button class="w-full" :is-disabled="value === undefined || value < 1 || value > STOCK_AVAILABLE" :is-pending="isSubmitting" type="submit" variant="primary">
        <template v-if="isSubmitting">
          <Spinner color="current" size="sm" />
          Processing...
        </template>
        <template v-else>Place Order</template>
      </Button>
    </Form>
</template>
