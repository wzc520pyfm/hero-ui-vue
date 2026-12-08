<script setup lang="ts">
import { ref } from "vue";
import { Label, ListBox, Select } from "@hero-ui-vue/vue";

const selected = ref(["california", "texas"]);
</script>
<template>
  <div class="space-y-4">
    <Select
      v-model="selected"
      class="w-[256px]"
      placeholder="请选择州"
      selection-mode="multiple"
    >
      <Label>州（受控多选）</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox selection-mode="multiple">
          <ListBox.Item id="california" text-value="加利福尼亚">
            加利福尼亚
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="texas" text-value="德克萨斯">
            德克萨斯
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="florida" text-value="佛罗里达">
            佛罗里达
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="new-york" text-value="纽约">
            纽约
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="illinois" text-value="伊利诺伊">
            伊利诺伊
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="pennsylvania" text-value="宾夕法尼亚">
            宾夕法尼亚
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <p class="text-sm text-muted">
      已选：{{ selected.length > 0 ? selected.join(", ") : "无" }}
    </p>
  </div>
</template>
