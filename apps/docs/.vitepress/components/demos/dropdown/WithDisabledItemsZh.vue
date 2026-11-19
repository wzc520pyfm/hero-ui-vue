<script setup lang="ts">
import { Button, Description, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";
import { Bars, Pencil, SquarePlus, TrashBin } from "./icons";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button is-icon-only aria-label="菜单" variant="secondary">
        <Bars class="outline-none" />
      </Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[220px]">
      <Dropdown.Menu :disabled-keys="['delete-file']">
        <Dropdown.Section>
          <Header>操作</Header>
          <Dropdown.Item id="new-file" text-value="新建文件">
            <div class="flex h-8 items-start justify-center pt-px">
              <SquarePlus class="size-4 shrink-0 text-muted" />
            </div>
            <div class="flex flex-col">
              <Label>新建文件</Label>
              <Description>创建新文件</Description>
            </div>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>N</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="edit-file" text-value="编辑文件">
            <div class="flex h-8 items-start justify-center pt-px">
              <Pencil class="size-4 shrink-0 text-muted" />
            </div>
            <div class="flex flex-col">
              <Label>编辑文件</Label>
              <Description>进行修改</Description>
            </div>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>E</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
        <Separator />
        <Dropdown.Section>
          <Header>危险区域</Header>
          <Dropdown.Item id="delete-file" text-value="删除文件" variant="danger">
            <div class="flex h-8 items-start justify-center pt-px">
              <TrashBin class="size-4 shrink-0 text-danger" />
            </div>
            <div class="flex flex-col">
              <Label>删除文件</Label>
              <Description>移至废纸篓</Description>
            </div>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Abbr key-value="shift" />
              <Kbd.Content>D</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
