<script setup lang="ts">
import { Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-64 gap-1.5" name="email">
      <Label class="font-medium text-neutral-800 dark:text-neutral-100">
        Email
      </Label>
      <Input type="email" :class="`text-sm text-neutral-800 placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-500 ${fieldClass}`" placeholder="you@email.com" />
    </TextField>
</template>
