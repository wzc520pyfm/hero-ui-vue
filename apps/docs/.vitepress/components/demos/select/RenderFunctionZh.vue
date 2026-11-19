<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- React `render={(props) => <div {...props} data-custom="foo" />}` maps to `as` plus fallthrough attributes. -->
  <Select as="div" class="w-[256px]" data-custom="foo" placeholder="请选择">
    <Label>州</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item id="florida" text-value="佛罗里达">
          佛罗里达
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="delaware" text-value="特拉华">
          特拉华
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="california" text-value="加利福尼亚">
          加利福尼亚
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="texas" text-value="德克萨斯">
          德克萨斯
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="new-york" text-value="纽约">
          纽约
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="washington" text-value="华盛顿">
          华盛顿
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
