<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <Select class="w-64" placeholder="请选择国家" selection-mode="multiple">
    <Label>拟访问国家</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox selection-mode="multiple">
        <ListBox.Item id="argentina" text-value="阿根廷">阿根廷<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="venezuela" text-value="委内瑞拉">委内瑞拉<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="japan" text-value="日本">日本<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="france" text-value="法国">法国<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="italy" text-value="意大利">意大利<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="spain" text-value="西班牙">西班牙<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="thailand" text-value="泰国">泰国<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="new-zealand" text-value="新西兰">新西兰<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="iceland" text-value="冰岛">冰岛<ListBox.ItemIndicator /></ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
