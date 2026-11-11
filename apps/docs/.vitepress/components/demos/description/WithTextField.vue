<script setup lang="ts">
import { Description, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
  <TextField class="w-64" name="username">
    <Label>Username</Label>
    <Input placeholder="jane_doe" />
    <Description>Choose a unique username for your profile.</Description>
  </TextField>
</template>
