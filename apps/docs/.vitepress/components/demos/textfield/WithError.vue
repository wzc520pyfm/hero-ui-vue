<script setup lang="ts">
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField is-invalid class="w-full max-w-64" name="email" type="email">
      <Label>
        Email
      </Label>
      <Input placeholder="user@example.com" />
      <FieldError>
        Please enter a valid email address
      </FieldError>
    </TextField>
</template>
