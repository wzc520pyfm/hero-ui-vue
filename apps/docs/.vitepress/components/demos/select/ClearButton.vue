<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <Select default-value="dog" class="w-56">
    <Label>Animal</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.ClearButton />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item id="cat">Cat</ListBox.Item>
        <ListBox.Item id="dog">Dog</ListBox.Item>
        <ListBox.Item id="kangaroo">Kangaroo</ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
