<script setup lang="ts">
import { Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-64" name="email" data-custom="foo">
      <Label>
        Email
      </Label>
      <Input type="email" placeholder="Enter your email" />
    </TextField>
</template>
