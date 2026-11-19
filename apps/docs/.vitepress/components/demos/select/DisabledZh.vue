<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <Select is-disabled class="w-[256px]" default-value="california" placeholder="请选择">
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
    <Select
      is-disabled
      class="w-[256px]"
      :default-value="['argentina', 'japan', 'france']"
      placeholder="请选择国家"
      selection-mode="multiple"
    >
      <Label>拟访问国家</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="argentina" text-value="阿根廷">
            阿根廷
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="venezuela" text-value="委内瑞拉">
            委内瑞拉
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="japan" text-value="日本">
            日本
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="france" text-value="法国">
            法国
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="italy" text-value="意大利">
            意大利
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="spain" text-value="西班牙">
            西班牙
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  </div>
</template>
