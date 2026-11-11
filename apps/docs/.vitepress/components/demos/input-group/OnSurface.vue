<script setup lang="ts">
import { Description, Input, InputGroup, Label, Surface, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <Surface class="rounded-2xl p-6">
      <TextField class="w-full max-w-[280px]" name="email">
        <Label>
          Email address
        </Label>
        <InputGroup variant="secondary">
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[280px]" placeholder="name@email.com" />
        </InputGroup>
        <Description>
          We'll never share this with anyone else
        </Description>
      </TextField>
    </Surface>
</template>
