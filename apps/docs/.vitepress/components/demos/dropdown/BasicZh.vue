<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">操作</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="new-file" text-value="新建文件">
          <Label>新建文件</Label>
        </Dropdown.Item>
        <Dropdown.Item id="copy-link" text-value="复制链接">
          <Label>复制链接</Label>
        </Dropdown.Item>
        <Dropdown.Item id="edit-file" text-value="编辑文件">
          <Label>编辑文件</Label>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" text-value="删除文件" variant="danger">
          <Label>删除文件</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
