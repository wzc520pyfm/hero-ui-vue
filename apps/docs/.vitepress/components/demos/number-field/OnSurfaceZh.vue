<script setup lang="ts">
import { Description, Label, NumberField, Surface } from "@hero-ui-vue/vue";
</script>
<template>
    <Surface class="flex w-full max-w-[280px] flex-col gap-4 rounded-3xl p-6">
      <NumberField :default-value="1024" :min-value="0" name="width" variant="secondary">
        <Label>
          宽度
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-full" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          以像素为单位输入宽度
        </Description>
      </NumberField>
      <NumberField :default-value="0.5" :format-options="{ style: 'percent' }" :max-value="1" :min-value="0" name="percentage" :step="0.1" variant="secondary">
        <Label>
          百分比
        </Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input class="w-full" />
          <NumberField.IncrementButton />
        </NumberField.Group>
        <Description>
          取值须在 0 到 100 之间
        </Description>
      </NumberField>
    </Surface>
</template>
