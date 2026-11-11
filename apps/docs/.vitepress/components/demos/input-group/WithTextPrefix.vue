<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-[280px]" default-value="heroui.com" name="website">
      <Label>
        Website
      </Label>
      <InputGroup>
        <InputGroup.Prefix>
          https://
        </InputGroup.Prefix>
        <InputGroup.Input class="w-full max-w-[280px]" />
      </InputGroup>
    </TextField>
</template>
