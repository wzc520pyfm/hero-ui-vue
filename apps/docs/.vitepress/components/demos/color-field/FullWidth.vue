<script setup lang="ts">
import { ColorField, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="w-[400px] space-y-4">
    <ColorField full-width default-value="#10B981" name="color">
      <Label>Brand Color</Label>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
    <ColorField full-width default-value="#8B5CF6" name="color-with-suffix">
      <Label>Theme Color</Label>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  </div>
</template>
