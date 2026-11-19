<script setup lang="ts">
import { ColorField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField is-required class="w-[280px]" name="color">
      <Label>品牌色</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
    </ColorField>
    <ColorField is-required class="w-[280px]" name="theme-color">
      <Label>主题色</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <Description>必填项</Description>
    </ColorField>
  </div>
</template>
