<script setup lang="ts">
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="w-[400px] space-y-4">
      <TextField full-width name="name">
        <Label>
          Your name
        </Label>
        <Input placeholder="John" />
      </TextField>
      <TextField full-width is-invalid is-required name="password">
        <Label>
          Password
        </Label>
        <Input type="password" />
        <FieldError>
          Password must be longer than 8 characters
        </FieldError>
      </TextField>
    </div>
</template>
