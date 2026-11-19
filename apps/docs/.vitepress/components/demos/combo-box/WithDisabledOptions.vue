<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ComboBox class="w-[256px]" :disabled-keys="['cat', 'kangaroo']">
    <Label>Animal</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Search animals..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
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
    </ComboBox.Popover>
  </ComboBox>
</template>
