<script setup lang="ts">
import { ColorField, FieldError, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField is-invalid is-required class="w-[280px]" name="color">
      <Label>Color</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <FieldError>Please enter a valid hex color</FieldError>
    </ColorField>
    <ColorField is-invalid class="w-[280px]" name="invalid-color">
      <Label>Background Color</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#FF5733" />
      </ColorField.Group>
      <FieldError>Invalid color format. Use hex (e.g., #FF5733)</FieldError>
    </ColorField>
  </div>
</template>
