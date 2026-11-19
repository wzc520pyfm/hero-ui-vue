<script setup lang="ts">
import { ColorField, FieldError, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField is-invalid is-required class="w-[280px]" name="color">
      <Label>颜色</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <FieldError>请输入有效的十六进制颜色</FieldError>
    </ColorField>
    <ColorField is-invalid class="w-[280px]" name="invalid-color">
      <Label>背景色</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#FF5733" />
      </ColorField.Group>
      <FieldError>颜色格式无效，请使用十六进制（例如 #FF5733）</FieldError>
    </ColorField>
  </div>
</template>
