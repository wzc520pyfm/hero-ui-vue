<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <div class="flex flex-col gap-4">
      <TextField is-disabled class="w-full max-w-[280px]" default-value="name@email.com" name="email">
        <Label>
          Email address
        </Label>
        <InputGroup>
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[280px]" />
        </InputGroup>
      </TextField>
      <TextField is-disabled class="w-full max-w-[280px]" default-value="10" name="price">
        <Label>
          Set a price
        </Label>
        <InputGroup>
          <InputGroup.Prefix>
            $
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[200px]" type="number" />
          <InputGroup.Suffix>
            USD
          </InputGroup.Suffix>
        </InputGroup>
      </TextField>
    </div>
</template>
