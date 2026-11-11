<script setup lang="ts">
import { ColorField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField is-required class="w-[280px]" name="color">
      <Label>Brand Color</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
    </ColorField>
    <ColorField is-required class="w-[280px]" name="theme-color">
      <Label>Theme Color</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <Description>Required field</Description>
    </ColorField>
  </div>
</template>
