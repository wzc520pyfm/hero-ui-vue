<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-[280px]" default-value="heroui" name="website">
      <Label>
        网站
      </Label>
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" />
        <InputGroup.Suffix>
          .com
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
