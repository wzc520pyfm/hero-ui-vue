<script setup lang="ts">
import { ref } from "vue";
import { Button, ColorField, ColorSwatch, Description, Label, parseColor, type Color } from "@hero-ui-vue/vue";

const value = ref<Color | null>(parseColor("#0485F7"));
</script>
<template>
  <div class="flex flex-col gap-4">
    <ColorField class="w-[280px]" name="color" v-model="value">
      <Label>颜色</Label>
      <ColorField.Group>
        <ColorField.Prefix>
          <ColorSwatch :color="value ?? undefined" size="xs" />
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
      <Description>当前值： {{ value ? value.toString("hex") : "（空）" }}</Description>
    </ColorField>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="value = parseColor('#EF4444')">设为红色</Button>
      <Button variant="tertiary" @press="value = parseColor('#10B981')">设为绿色</Button>
      <Button variant="tertiary" @press="value = null">清空</Button>
    </div>
  </div>
</template>
