<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("");
const message = computed(() =>
  value.value.length === 0
    ? "Username is required"
    : value.value.length < 3
      ? "Username must be at least 3 characters"
      : "",
);
</script>
<template>
  <TextField class="w-64" :is-invalid="!!message" v-model="value">
    <Label>Username</Label>
    <Input placeholder="Enter username" />
    <FieldError v-if="message">{{ message }}</FieldError>
  </TextField>
</template>
