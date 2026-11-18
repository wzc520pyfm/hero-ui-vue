<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="w-[400px] space-y-4">
    <Select full-width placeholder="Select one">
      <Label>Favorite Animal</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="cat" text-value="Cat">
            Cat
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="dog" text-value="Dog">
            Dog
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="bird" text-value="Bird">
            Bird
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  </div>
</template>
