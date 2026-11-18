<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- React `render={(props) => <div {...props} data-custom="foo" />}` maps to `as` plus fallthrough attributes. -->
  <Select as="div" class="w-[256px]" data-custom="foo" placeholder="Select one">
    <Label>State</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item id="florida" text-value="Florida">
          Florida
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="delaware" text-value="Delaware">
          Delaware
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="california" text-value="California">
          California
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="texas" text-value="Texas">
          Texas
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="new-york" text-value="New York">
          New York
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="washington" text-value="Washington">
          Washington
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
