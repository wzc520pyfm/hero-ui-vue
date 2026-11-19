<script setup lang="ts">
import { ColorField, Description, Label, Surface } from "@hero-ui-vue/vue";
</script>
<template>
  <Surface class="w-[320px] p-4">
    <ColorField default-value="#3B82F6" name="color">
      <Label>主题色</Label>
      <ColorField.Group variant="secondary">
        <ColorField.Input />
      </ColorField.Group>
      <Description>选择你的主题色</Description>
    </ColorField>
  </Surface>
</template>
