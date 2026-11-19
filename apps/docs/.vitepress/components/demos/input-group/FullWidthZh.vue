<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope, Eye } from "../../icons";
</script>
<template>
    <div class="w-[400px] space-y-4">
      <TextField full-width name="email">
        <Label>
          邮箱地址
        </Label>
        <InputGroup full-width>
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input placeholder="name@email.com" />
        </InputGroup>
      </TextField>
      <TextField full-width name="password">
        <Label>
          密码
        </Label>
        <InputGroup full-width>
          <InputGroup.Input placeholder="输入密码" type="password" />
          <InputGroup.Suffix>
            <Eye class="size-4 text-muted" />
          </InputGroup.Suffix>
        </InputGroup>
      </TextField>
    </div>
</template>
