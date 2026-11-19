<script setup lang="ts">
import { Input, InputGroup, Spinner, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-[280px]" default-value="发送中…" name="status">
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" />
        <InputGroup.Suffix>
          <Spinner class="size-4" />
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
