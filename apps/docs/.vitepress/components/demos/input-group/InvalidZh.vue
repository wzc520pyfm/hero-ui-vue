<script setup lang="ts">
import { FieldError, Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <div class="flex flex-col gap-4">
      <TextField is-invalid is-required class="w-full max-w-[280px]" name="email">
        <Label>
          邮箱地址
        </Label>
        <InputGroup>
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[280px]" placeholder="name@email.com" />
        </InputGroup>
        <FieldError>
          请输入有效的邮箱地址
        </FieldError>
      </TextField>
      <TextField is-invalid is-required class="w-full max-w-[280px]" name="price">
        <Label>
          设置价格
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
          价格必须大于 0
        </FieldError>
      </TextField>
    </div>
</template>
