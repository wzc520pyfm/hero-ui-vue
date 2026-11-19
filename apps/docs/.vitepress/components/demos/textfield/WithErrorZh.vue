<script setup lang="ts">
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField is-invalid class="w-full max-w-64" name="email" type="email">
      <Label>
        邮箱
      </Label>
      <Input placeholder="user@example.com" />
      <FieldError>
        请输入有效的邮箱地址
      </FieldError>
    </TextField>
</template>
