<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <Select class="w-[256px]" placeholder="Select one" variant="primary">
      <Label>Primary variant</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
            <ListBox.Item id="option1" text-value="Option 1">
              Option 1
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="option2" text-value="Option 2">
              Option 2
              <ListBox.ItemIndicator />
            </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <Select class="w-[256px]" placeholder="Select one" variant="secondary">
      <Label>Secondary variant</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
            <ListBox.Item id="option1" text-value="Option 1">
              Option 1
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="option2" text-value="Option 2">
              Option 2
              <ListBox.ItemIndicator />
            </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  </div>
</template>
