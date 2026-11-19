<script setup lang="ts">
import { ref } from "vue";
import { ColorField, ColorSwatch, Label, parseColor, type Color } from "@hero-ui-vue/vue";

const color = ref<Color | null>(parseColor("#0485F7"));
</script>
<template>
  <!-- React `render={(props) => <div {...props} data-custom="foo" />}` maps to `as` plus fallthrough attributes. -->
  <ColorField v-model="color" as="div" class="w-[280px]" data-custom="foo" name="color">
    <Label>Color</Label>
    <ColorField.Group as="div" data-custom="foo">
      <ColorField.Prefix>
        <ColorSwatch :color="color ?? undefined" size="xs" />
      </ColorField.Prefix>
      <ColorField.Input />
    </ColorField.Group>
  </ColorField>
</template>
