<script setup lang="ts">
import { FieldError, Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <div class="flex flex-col gap-4">
      <TextField is-invalid is-required class="w-full max-w-[280px]" name="email">
        <Label>
          Email address
        </Label>
        <InputGroup>
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[280px]" placeholder="name@email.com" />
        </InputGroup>
        <FieldError>
          Please enter a valid email address
        </FieldError>
      </TextField>
      <TextField is-invalid is-required class="w-full max-w-[280px]" name="price">
        <Label>
          Set a price
        </Label>
        <InputGroup>
          <InputGroup.Prefix>
            $
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[200px]" placeholder="0" type="number" />
          <InputGroup.Suffix>
            USD
          </InputGroup.Suffix>
        </InputGroup>
        <FieldError>
          Price must be greater than 0
        </FieldError>
      </TextField>
    </div>
</template>
