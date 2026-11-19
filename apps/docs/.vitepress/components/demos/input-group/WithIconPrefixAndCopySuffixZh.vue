<script setup lang="ts">
import { Button, Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Copy, Globe } from "../../icons";
</script>
<template>
    <TextField class="w-full max-w-[280px]" default-value="heroui.com" name="website">
      <Label>
        网站
      </Label>
      <InputGroup>
        <InputGroup.Prefix>
          <Globe class="size-4 text-muted" />
        </InputGroup.Prefix>
        <InputGroup.Input class="w-full max-w-[280px]" />
        <InputGroup.Suffix class="pe-0">
          <Button is-icon-only aria-label="复制" size="sm" variant="ghost">
            <Copy class="size-4" />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
