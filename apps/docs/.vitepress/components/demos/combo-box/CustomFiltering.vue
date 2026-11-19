<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "cat", name: "Cat" },
  { id: "dog", name: "Dog" },
  { id: "bird", name: "Bird" },
  { id: "fish", name: "Fish" },
  { id: "hamster", name: "Hamster" },
];

function filterAnimal(text: string, inputValue: string) {
  if (!inputValue) return true;
  return text.toLowerCase().includes(inputValue.toLowerCase());
}
</script>
<template>
  <ComboBox class="w-[256px]" :default-filter="filterAnimal">
    <Label>Animal (custom filter)</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Search animals..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
        <ListBox.Item v-for="animal in animals" :id="animal.id" :key="animal.id" :text-value="animal.name">
          {{ animal.name }}
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
