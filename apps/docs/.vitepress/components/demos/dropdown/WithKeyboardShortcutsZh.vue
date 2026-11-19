<script setup lang="ts">
import { Button, Dropdown, Kbd, Label } from "@hero-ui-vue/vue";

function onAction(key: string | number) {
  console.log(`Selected: ${key}`);
}
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">操作</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu @action="onAction">
        <Dropdown.Item id="new" text-value="新建">
          <Label>新建</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>N</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="open" text-value="打开">
          <Label>打开</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>O</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="save" text-value="保存">
          <Label>保存</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>S</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="delete" text-value="删除" variant="danger">
          <Label>删除</Label>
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
