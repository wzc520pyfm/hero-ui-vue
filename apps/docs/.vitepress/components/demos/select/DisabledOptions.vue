<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <Select class="w-[256px]" :disabled-keys="['cat', 'kangaroo']" placeholder="Select an animal">
    <Label>Animal</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item id="dog" text-value="Dog">
          Dog
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="cat" text-value="Cat">
          Cat
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="bird" text-value="Bird">
          Bird
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="kangaroo" text-value="Kangaroo">
          Kangaroo
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="elephant" text-value="Elephant">
          Elephant
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="tiger" text-value="Tiger">
          Tiger
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
