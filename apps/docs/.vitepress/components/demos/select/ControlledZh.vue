<script setup lang="ts">
import { computed, ref } from "vue";
import { Label, ListBox, Select } from "@hero-ui-vue/vue";

const states = [
  { id: "california", name: "加利福尼亚" },
  { id: "texas", name: "德克萨斯" },
  { id: "florida", name: "佛罗里达" },
  { id: "new-york", name: "纽约" },
  { id: "illinois", name: "伊利诺伊" },
  { id: "pennsylvania", name: "宾夕法尼亚" },
];
const state = ref<string | null>("california");
const selectedState = computed(() => states.find((item) => item.id === state.value));
</script>
<template>
  <div class="space-y-2">
    <Select v-model="state" class="w-[256px]" placeholder="请选择州">
      <Label>州（受控）</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="item in states" :id="item.id" :key="item.id" :text-value="item.name">
            {{ item.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <p class="text-sm text-muted">已选： {{ selectedState?.name || "无" }}</p>
  </div>
</template>
