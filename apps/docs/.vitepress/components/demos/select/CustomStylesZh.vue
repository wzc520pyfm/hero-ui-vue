<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";

const itemClass = "rounded-lg data-[focused=true]:bg-accent/10 data-[selected=true]:text-foreground";
</script>
<template>
  <Select class="w-56" placeholder="选择套餐" variant="secondary">
    <Label class="font-medium text-foreground">套餐</Label>
    <Select.Trigger class="rounded-xl bg-default">
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover class="rounded-xl border border-border bg-surface p-1 shadow-lg">
      <ListBox>
        <ListBox.Item id="free" :class="itemClass" text-value="免费">
          免费
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="pro" :class="itemClass" text-value="专业版">
          专业版
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
