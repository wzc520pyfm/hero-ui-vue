<script setup lang="ts">
import { computed, ref } from "vue";
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "cat", name: "猫" },
  { id: "dog", name: "狗" },
  { id: "bird", name: "鸟" },
  { id: "fish", name: "鱼" },
  { id: "hamster", name: "仓鼠" },
];

const selectedKey = ref<string | null>("cat");
const selectedAnimal = computed(() => animals.find((animal) => animal.id === selectedKey.value));
</script>
<template>
  <div class="space-y-2">
    <ComboBox class="w-[256px]" v-model:selected-key="selectedKey">
      <Label>动物（受控）</Label>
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
    <p class="text-sm text-muted">已选： {{ selectedAnimal?.name || "无" }}</p>
  </div>
</template>
