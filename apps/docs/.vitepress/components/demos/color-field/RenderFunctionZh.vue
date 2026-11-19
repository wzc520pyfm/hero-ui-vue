<script setup lang="ts">
import { ref } from "vue";
import { ColorField, ColorSwatch, Label, parseColor, type Color } from "@hero-ui-vue/vue";

const color = ref<Color | null>(parseColor("#0485F7"));
</script>
<template>
  <ColorField v-model="color" as="div" class="w-[280px]" data-custom="foo" name="color">
    <Label>颜色</Label>
    <ColorField.Group as="div" data-custom="foo">
      <ColorField.Prefix>
        <ColorSwatch :color="color ?? undefined" size="xs" />
      </ColorField.Prefix>
      <ColorField.Input />
    </ColorField.Group>
  </ColorField>
</template>
