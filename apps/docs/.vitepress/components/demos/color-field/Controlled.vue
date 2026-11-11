<script setup lang="ts">
import { ref } from "vue";
import { Button, ColorField, ColorSwatch, Description, Label, parseColor, type Color } from "@hero-ui-vue/vue";

const value = ref<Color | null>(parseColor("#0485F7"));
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField class="w-[280px]" name="color" v-model="value">
      <Label>Color</Label>
      <ColorField.Group>
        <ColorField.Prefix>
          <ColorSwatch :color="value ?? undefined" size="xs" />
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
      <Description>Current value: {{ value ? value.toString("hex") : "(empty)" }}</Description>
    </ColorField>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="value = parseColor('#EF4444')">Set Red</Button>
      <Button variant="tertiary" @press="value = parseColor('#10B981')">Set Green</Button>
      <Button variant="tertiary" @press="value = null">Clear</Button>
    </div>
  </div>
</template>
