<script setup lang="ts">
import { Description, Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
    <div class="flex flex-col gap-4">
      <TextField is-required class="w-full max-w-[280px]" name="email">
        <Label>
          邮箱地址
        </Label>
        <InputGroup>
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input class="w-full max-w-[280px]" placeholder="name@email.com" />
        </InputGroup>
      </TextField>
      <TextField is-required class="w-full max-w-[280px]" name="price">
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
        <Description>
          客户将支付的价格
        </Description>
      </TextField>
    </div>
</template>
