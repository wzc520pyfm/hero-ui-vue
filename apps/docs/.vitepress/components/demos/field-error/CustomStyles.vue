<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("jr");
const isInvalid = computed(() => value.value.length > 0 && value.value.length < 3);
</script>
<template>
    <TextField v-model="value" class="w-64" :is-invalid="isInvalid">
      <Label for="handle">
        Handle
      </Label>
      <Input class="bg-field font-mono" id="handle" placeholder="min. 3 characters" />
      <FieldError class="font-medium">
        Handle must be at least 3 characters
      </FieldError>
    </TextField>
</template>
