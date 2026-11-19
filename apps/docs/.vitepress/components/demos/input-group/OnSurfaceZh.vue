<script setup lang="ts">
import { Description, Input, InputGroup, Label, Surface, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <Surface class="rounded-2xl p-6">
      <TextField class="w-full max-w-[280px]" name="email">
        <Label>
          邮箱地址
        </Label>
        <InputGroup variant="secondary">
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[280px]" placeholder="name@email.com" />
        </InputGroup>
        <Description>
          我们不会将此邮箱分享给任何人
        </Description>
      </TextField>
    </Surface>
</template>
