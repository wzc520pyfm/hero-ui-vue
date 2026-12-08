<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <Select class="w-[256px]" :disabled-keys="['cat', 'kangaroo']" placeholder="请选择动物">
    <Label>动物</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item id="dog" text-value="狗">
          狗
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="cat" text-value="猫">
          猫
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="bird" text-value="鸟">
          鸟
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="kangaroo" text-value="袋鼠">
          袋鼠
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="elephant" text-value="大象">
          大象
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="tiger" text-value="老虎">
          老虎
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
