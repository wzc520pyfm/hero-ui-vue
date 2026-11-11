<script setup lang="ts">
import { Button, Form, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <Form class="flex w-80 flex-col gap-3 rounded-xl border border-border/80 bg-surface p-4 shadow-sm" @submit="e => e.preventDefault()">
      <TextField is-required name="email">
        <Label>
          Work email
        </Label>
        <Input type="email" class="bg-field" placeholder="you@company.com" />
      </TextField>
      <Button class="w-full" type="submit">
        Continue
      </Button>
    </Form>
</template>
