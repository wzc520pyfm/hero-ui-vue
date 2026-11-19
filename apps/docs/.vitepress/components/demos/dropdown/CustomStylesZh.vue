<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button variant="secondary">操作</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="rounded-xl border border-border/80 bg-surface p-1 shadow-sm">
      <Dropdown.Menu>
        <Dropdown.Item class="rounded-lg data-[focused=true]:bg-default" id="rename" text-value="重命名">
          <Label>重命名</Label>
        </Dropdown.Item>
        <Dropdown.Item
          class="rounded-lg data-[focused=true]:bg-default"
          id="duplicate"
          text-value="复制"
        >
          <Label>复制</Label>
        </Dropdown.Item>
        <Dropdown.Item
          class="rounded-lg data-[focused=true]:bg-danger-soft"
          id="delete"
          text-value="删除"
          variant="danger"
        >
          <Label>删除</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
