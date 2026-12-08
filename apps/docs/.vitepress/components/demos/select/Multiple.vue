<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <Select class="w-64" placeholder="Select countries" selection-mode="multiple">
    <Label>Countries to Visit</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox selection-mode="multiple">
        <ListBox.Item id="argentina" text-value="Argentina">Argentina<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="venezuela" text-value="Venezuela">Venezuela<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="japan" text-value="Japan">Japan<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="france" text-value="France">France<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="italy" text-value="Italy">Italy<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="spain" text-value="Spain">Spain<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="thailand" text-value="Thailand">Thailand<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="new-zealand" text-value="New Zealand">New Zealand<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="iceland" text-value="Iceland">Iceland<ListBox.ItemIndicator /></ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
