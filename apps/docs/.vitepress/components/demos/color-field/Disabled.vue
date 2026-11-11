<script setup lang="ts">
import { ColorField, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField is-disabled class="w-[280px]" default-value="#0485F7" name="color">
      <Label>Color</Label>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
      <Description>This color field is disabled</Description>
    </ColorField>
    <ColorField is-disabled class="w-[280px]" name="color-empty">
      <Label>Color</Label>
      <ColorField.Group>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <Description>This color field is disabled</Description>
    </ColorField>
  </div>
</template>
