<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "cat", name: "猫" },
  { id: "dog", name: "狗" },
  { id: "bird", name: "鸟" },
  { id: "fish", name: "鱼" },
  { id: "hamster", name: "仓鼠" },
];

function filterAnimal(text: string, inputValue: string) {
  if (!inputValue) return true;
  return text.toLowerCase().includes(inputValue.toLowerCase());
}
</script>
<template>
  <ComboBox class="w-[256px]" :default-filter="filterAnimal">
    <Label>动物（自定义筛选）</Label>
    <ComboBox.InputGroup>
      <Input placeholder="搜索动物…" />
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
