<script setup lang="ts">
import { InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
  <TextField class="w-full max-w-xs" name="email">
    <Label>工作邮箱</Label>
    <InputGroup class="rounded-xl border border-border/80 bg-default shadow-sm">
      <InputGroup.Prefix>
        <Envelope class="size-4 text-muted" />
      </InputGroup.Prefix>
      <InputGroup.Input placeholder="you@company.com" />
    </InputGroup>
  </TextField>
</template>
