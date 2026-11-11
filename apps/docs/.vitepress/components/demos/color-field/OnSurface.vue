<script setup lang="ts">
import { ColorField, Description, Label, Surface } from "@hero-ui-vue/vue";
</script>
<template>
  <Surface class="w-[320px] p-4">
    <ColorField default-value="#3B82F6" name="color">
      <Label>Theme Color</Label>
      <ColorField.Group variant="secondary">
        <ColorField.Input />
      </ColorField.Group>
      <Description>Select your theme color</Description>
    </ColorField>
  </Surface>
</template>
