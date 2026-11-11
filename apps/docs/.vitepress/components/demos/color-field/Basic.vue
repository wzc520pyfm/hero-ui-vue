<script setup lang="ts">
import { ref } from "vue";
import { ColorField, ColorSwatch, Label, parseColor, type Color } from "@hero-ui-vue/vue";

const color = ref<Color | null>(parseColor("#0485F7"));
</script>
<template>
  <ColorField class="w-[280px]" name="color" v-model="color">
    <Label>Color</Label>
    <ColorField.Group>
      <ColorField.Prefix>
        <ColorSwatch :color="color ?? undefined" size="xs" />
      </ColorField.Prefix>
      <ColorField.Input />
    </ColorField.Group>
  </ColorField>
</template>
