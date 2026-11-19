<script setup lang="ts">
import { ColorField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField class="w-[280px]" default-value="#3B82F6" name="color">
      <Label>主色</Label>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
      <Description>输入品牌主色</Description>
    </ColorField>
    <ColorField class="w-[280px]" default-value="#F59E0B" name="accent-color">
      <Label>强调色</Label>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
      <Description>用于高亮与行动按钮</Description>
    </ColorField>
  </div>
</template>
