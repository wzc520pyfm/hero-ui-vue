<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ComboBox menu-trigger="input" class="w-56">
    <Label>Opens while typing</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Type to search" />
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
