<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "aardvark", name: "土豚" },
  { id: "cat", name: "猫" },
  { id: "dog", name: "狗" },
  { id: "kangaroo", name: "袋鼠" },
  { id: "panda", name: "熊猫" },
  { id: "snake", name: "蛇" },
];
</script>
<template>
  <ComboBox is-read-only class="w-[256px]" default-selected-key="cat" default-input-value="猫">
    <Label>最喜欢的动物</Label>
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
