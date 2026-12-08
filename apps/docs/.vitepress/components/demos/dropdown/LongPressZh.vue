<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown trigger="longPress">
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">长按</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="new-file" text-value="新建文件">
          <Label>新建文件</Label>
        </Dropdown.Item>
        <Dropdown.Item id="open-file" text-value="打开文件">
          <Label>打开文件</Label>
        </Dropdown.Item>
        <Dropdown.Item id="save-file" text-value="保存文件">
          <Label>保存文件</Label>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" text-value="删除文件" variant="danger">
          <Label>删除文件</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
