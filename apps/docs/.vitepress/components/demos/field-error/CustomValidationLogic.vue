<script setup lang="ts">
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

function validate(value: string) {
  if (!value.includes("@")) return "Please include an @ in the email address";
  return null;
}
</script>
<template>
  <TextField class="w-64" :validate="validate" is-required>
    <Label>Email</Label>
    <Input type="email" placeholder="you@example.com" />
    <FieldError />
  </TextField>
</template>
