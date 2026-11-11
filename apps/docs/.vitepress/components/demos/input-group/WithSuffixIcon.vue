<script setup lang="ts">
import { Description, Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <TextField class="w-full max-w-[280px]" name="email">
      <Label>
        Email address
      </Label>
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" placeholder="name@email.com" />
        <InputGroup.Suffix>
          <Envelope class="size-4 text-muted" />
        </InputGroup.Suffix>
      </InputGroup>
      <Description>
        We don't send spam
      </Description>
    </TextField>
</template>
