<script setup lang="ts">
import { Description, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField is-required class="w-full max-w-64" name="fullName">
      <Label>
        全名
      </Label>
      <Input placeholder="John Doe" />
      <Description>
        此字段为必填项
      </Description>
    </TextField>
</template>
