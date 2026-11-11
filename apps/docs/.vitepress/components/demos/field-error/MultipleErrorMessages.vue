<script setup lang="ts">
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

function validate(value: string) {
  const errors: string[] = [];
  if (value.length < 8) errors.push("Must be at least 8 characters");
  if (!/[A-Z]/.test(value)) errors.push("Must include an uppercase letter");
  if (!/[0-9]/.test(value)) errors.push("Must include a number");
  return errors.length ? errors : null;
}
</script>
<template>
  <TextField class="w-64" :validate="validate" is-required name="password">
    <Label>Password</Label>
    <Input type="password" />
    <FieldError />
  </TextField>
</template>
