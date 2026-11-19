<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <div class="flex flex-col gap-4">
      <TextField class="w-[280px]" name="primary">
        <Label>
          主要变体
        </Label>
        <InputGroup variant="primary">
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input placeholder="name@email.com" />
        </InputGroup>
      </TextField>
      <TextField class="w-[280px]" name="secondary">
        <Label>
          次要变体
        </Label>
        <InputGroup variant="secondary">
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input placeholder="name@email.com" />
        </InputGroup>
      </TextField>
    </div>
</template>
