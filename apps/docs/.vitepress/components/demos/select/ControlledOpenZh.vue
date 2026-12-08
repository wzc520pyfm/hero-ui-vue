<script setup lang="ts">
import { ref } from "vue";
import { Button, Label, ListBox, Select } from "@hero-ui-vue/vue";

const isOpen = ref(false);
</script>
<template>
  <div class="space-y-4">
    <Select v-model:is-open="isOpen" class="w-[256px]" placeholder="请选择">
      <Label>州</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="florida" text-value="佛罗里达">
            佛罗里达
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="delaware" text-value="特拉华">
            特拉华
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="california" text-value="加利福尼亚">
            加利福尼亚
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="texas" text-value="德克萨斯">
            德克萨斯
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="new-york" text-value="纽约">
            纽约
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="washington" text-value="华盛顿">
            华盛顿
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <Button @press="isOpen = !isOpen">{{ isOpen ? "关闭" : "打开" }}选择框</Button>
    <p class="text-sm text-muted">选择框{{ isOpen ? "已打开" : "已关闭" }}</p>
  </div>
</template>
