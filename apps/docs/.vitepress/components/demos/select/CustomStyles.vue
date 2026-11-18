<script setup lang="ts">
import { Label, ListBox, Select } from "@hero-ui-vue/vue";

const itemClass = "rounded-lg data-[focused=true]:bg-accent/10 data-[selected=true]:text-foreground";
</script>
<template>
  <Select class="w-56" placeholder="Pick a plan" variant="secondary">
    <Label class="font-medium text-foreground">Plan</Label>
    <Select.Trigger class="rounded-xl bg-default">
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover class="rounded-xl border border-border bg-surface p-1 shadow-lg">
      <ListBox>
        <ListBox.Item id="free" :class="itemClass" text-value="Free">
          Free
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="pro" :class="itemClass" text-value="Pro">
          Pro
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
