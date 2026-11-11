<script setup lang="ts">
import { Label, NumberField } from "@hero-ui-vue/vue";
</script>
<template>
    <NumberField class="w-full max-w-64" :default-value="99" :min-value="0" name="amount" :format-options="{ currency: 'EUR', currencySign: 'accounting', style: 'currency' }">
      <Label>
        Number field with chevrons
      </Label>
      <NumberField.Group class="flex">
        <NumberField.Input class="flex-1" />
        <div class="flex h-full flex-col border-s border-field-placeholder/15">
          <NumberField.IncrementButton class="flex h-1/2 w-6 items-center justify-center rounded-none border-0 pt-0.5 text-sm">
            <svg aria-hidden="true" height="11" view-box="0 0 16 16" width="11" xmlns="http://www.w3.org/2000/svg">
              <path clip-rule="evenodd" d="M13.03 10.53a.75.75 0 0 1-1.06 0L8 6.56l-3.97 3.97a.75.75 0 1 1-1.06-1.06l4.5-4.5a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1 0 1.06" fill="currentColor" fill-rule="evenodd" />
            </svg>
          </NumberField.IncrementButton>
          <NumberField.DecrementButton class="flex h-1/2 w-6 items-center justify-center rounded-none border-0 pb-0.5 text-sm">
            <svg aria-hidden="true" height="11" view-box="0 0 16 16" width="11" xmlns="http://www.w3.org/2000/svg">
              <path clip-rule="evenodd" d="M2.97 5.47a.75.75 0 0 1 1.06 0L8 9.44l3.97-3.97a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 0-1.06" fill="currentColor" fill-rule="evenodd" />
            </svg>
          </NumberField.DecrementButton>
        </div>
      </NumberField.Group>
    </NumberField>
</template>
