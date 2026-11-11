<script setup lang="ts">
import { ColorField, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField class="w-[280px]" default-value="#0485F7" name="primary-color">
      <Label>Primary variant</Label>
      <ColorField.Group variant="primary">
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
    <ColorField class="w-[280px]" default-value="#F43F5E" name="secondary-color">
      <Label>Secondary variant</Label>
      <ColorField.Group variant="secondary">
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  </div>
</template>
