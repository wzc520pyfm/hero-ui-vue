<script setup lang="ts">
import { Description, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField is-required class="w-full max-w-64" name="fullName">
      <Label>
        Full Name
      </Label>
      <Input placeholder="John Doe" />
      <Description>
        This field is required
      </Description>
    </TextField>
</template>
