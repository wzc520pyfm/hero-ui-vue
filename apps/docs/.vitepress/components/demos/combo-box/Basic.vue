<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ComboBox class="w-56">
    <Label>Animal</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Select an animal" />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
        <ListBox.Item id="cat">Cat</ListBox.Item>
        <ListBox.Item id="dog">Dog</ListBox.Item>
        <ListBox.Item id="kangaroo">Kangaroo</ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
