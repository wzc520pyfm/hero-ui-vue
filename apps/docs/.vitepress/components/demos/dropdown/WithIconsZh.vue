<script setup lang="ts">
import { Button, Dropdown, Kbd, Label } from "@hero-ui-vue/vue";
import { FloppyDisk, FolderOpen, SquarePlus, TrashBin } from "./icons";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">操作</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="new-file" text-value="新建文件">
          <SquarePlus class="size-4 shrink-0 text-muted" />
          <Label>新建文件</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>N</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="open-file" text-value="打开文件">
          <FolderOpen class="size-4 shrink-0 text-muted" />
          <Label>打开文件</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>O</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="save-file" text-value="保存文件">
          <FloppyDisk class="size-4 shrink-0 text-muted" />
          <Label>保存文件</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>S</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" text-value="删除文件" variant="danger">
          <TrashBin class="size-4 shrink-0 text-danger" />
          <Label>删除文件</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Abbr key-value="shift" />
            <Kbd.Content>D</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
