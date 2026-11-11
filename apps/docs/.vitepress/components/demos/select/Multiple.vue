<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <Select selection-mode="multiple" class="w-56">
    <Label>Animals</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item id="cat">Cat<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="dog">Dog<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item id="kangaroo">Kangaroo<ListBox.ItemIndicator /></ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
