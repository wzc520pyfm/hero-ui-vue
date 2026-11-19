<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, FieldError, Label, NumberField } from "@hero-ui-vue/vue";

const value = ref(undefined);
const isInvalid = computed(() => value.value !== undefined && (value.value < 0 || value.value > 100));
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <NumberField v-model="value" is-required :format-options="{ style: 'percent' }" :is-invalid="isInvalid" :max-value="1" :min-value="0" name="percentage" :step="0.1">
        <Label>
          百分比
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-[120px]" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <FieldError v-if="isInvalid">
          百分比必须在 0 到 100 之间
        </FieldError>
        <Description v-else>
          请输入 0 到 100 之间的值
        </Description>
      </NumberField>
    </div>
</template>
