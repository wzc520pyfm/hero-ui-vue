<script setup lang="ts">
import { Description, Header, Kbd, Label, ListBox, Separator, Surface } from "@hero-ui-vue/vue";
import { PencilIcon, SquarePlusIcon, TrashBinIcon } from "../gravity-icons";

function onAction(key: string | number) {
  alert(`已选项目：${key}`);
}
</script>

<template>
  <Surface class="w-[256px] rounded-3xl shadow-surface">
    <ListBox
      aria-label="文件操作"
      class="w-full p-2"
      :disabled-keys="['delete-file']"
      selection-mode="none"
      @action="onAction"
    >
      <ListBox.Section>
        <Header>操作</Header>
        <ListBox.Item id="new-file" text-value="新建文件">
          <div class="flex h-8 items-start justify-center pt-px">
            <SquarePlusIcon class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>新建文件</Label>
            <Description>创建新文件</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>N</Kbd.Content>
          </Kbd>
        </ListBox.Item>
        <ListBox.Item id="edit-file" text-value="编辑文件">
          <div class="flex h-8 items-start justify-center pt-px">
            <PencilIcon class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>编辑文件</Label>
            <Description>进行修改</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>E</Kbd.Content>
          </Kbd>
        </ListBox.Item>
      </ListBox.Section>
      <Separator />
      <ListBox.Section>
        <Header>危险区域</Header>
        <ListBox.Item id="delete-file" text-value="删除文件" variant="danger">
          <div class="flex h-8 items-start justify-center pt-px">
            <TrashBinIcon class="size-4 shrink-0 text-danger" />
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
        </ListBox.Item>
      </ListBox.Section>
    </ListBox>
  </Surface>
</template>
