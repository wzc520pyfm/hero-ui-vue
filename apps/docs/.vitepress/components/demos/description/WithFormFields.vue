<script setup lang="ts">
import { Description, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
  <TextField class="w-64" name="email">
    <Label>Email</Label>
    <Input type="email" placeholder="you@example.com" />
    <Description>We'll never share your email.</Description>
  </TextField>
</template>
