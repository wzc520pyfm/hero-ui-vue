<script setup lang="ts">
import { ColorField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField is-disabled class="w-[280px]" default-value="#0485F7" name="color">
      <Label>颜色</Label>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
      <Description>该颜色字段已禁用</Description>
    </ColorField>
    <ColorField is-disabled class="w-[280px]" name="color-empty">
      <Label>颜色</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <Description>该颜色字段已禁用</Description>
    </ColorField>
  </div>
</template>
