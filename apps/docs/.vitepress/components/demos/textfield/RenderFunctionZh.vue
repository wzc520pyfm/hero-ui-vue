<script setup lang="ts">
import { Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-64" name="email" type="email" data-custom="foo">
      <Label>
        邮箱
      </Label>
      <Input placeholder="输入你的邮箱" />
    </TextField>
</template>
