<script setup lang="ts">
import { computed, ref } from "vue";
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "cat", name: "Cat" },
  { id: "dog", name: "Dog" },
  { id: "bird", name: "Bird" },
  { id: "fish", name: "Fish" },
  { id: "hamster", name: "Hamster" },
];

const selectedKey = ref<string | null>("cat");
const selectedAnimal = computed(() => animals.find((animal) => animal.id === selectedKey.value));
</script>
<template>
  <div class="space-y-2">
    <ComboBox class="w-[256px]" v-model:selected-key="selectedKey">
      <Label>Animal (controlled)</Label>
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
    <p class="text-sm text-muted">Selected: {{ selectedAnimal?.name || "None" }}</p>
  </div>
</template>
