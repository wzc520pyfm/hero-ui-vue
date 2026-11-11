<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Globe } from "../../icons";
</script>
<template>
    <TextField class="w-full max-w-[280px]" default-value="heroui" name="website">
      <Label>
        Website
      </Label>
      <InputGroup>
        <InputGroup.Prefix>
          <Globe class="size-4 text-muted" />
        </InputGroup.Prefix>
        <InputGroup.Input class="w-full max-w-[280px]" />
        <InputGroup.Suffix>
          .com
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
