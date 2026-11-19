<script setup lang="ts">
import { Description, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField is-disabled class="w-full max-w-64" name="accountId" value="USR-12345">
      <Label>
        账户 ID
      </Label>
      <Input placeholder="自动生成" />
      <Description>
        此字段不可编辑
      </Description>
    </TextField>
</template>
