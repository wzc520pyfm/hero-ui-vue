<script setup lang="ts">
import { Description, Header, Kbd, Label, ListBox, Separator, Surface } from "@hero-ui-vue/vue";
import { PencilIcon, SquarePlusIcon, TrashBinIcon } from "../gravity-icons";

function onAction(key: string | number) {
  alert(`Selected item: ${key}`);
}
</script>

<template>
  <Surface class="w-[256px] rounded-3xl shadow-surface">
    <ListBox
      aria-label="File actions"
      class="w-full p-2"
      :disabled-keys="['delete-file']"
      selection-mode="none"
      @action="onAction"
    >
      <ListBox.Section>
        <Header>Actions</Header>
        <ListBox.Item id="new-file" text-value="New file">
          <div class="flex h-8 items-start justify-center pt-px">
            <SquarePlusIcon class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>New file</Label>
            <Description>Create a new file</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>N</Kbd.Content>
          </Kbd>
        </ListBox.Item>
        <ListBox.Item id="edit-file" text-value="Edit file">
          <div class="flex h-8 items-start justify-center pt-px">
            <PencilIcon class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>Edit file</Label>
            <Description>Make changes</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>E</Kbd.Content>
          </Kbd>
        </ListBox.Item>
      </ListBox.Section>
      <Separator />
      <ListBox.Section>
        <Header>Danger zone</Header>
        <ListBox.Item id="delete-file" text-value="Delete file" variant="danger">
          <div class="flex h-8 items-start justify-center pt-px">
            <TrashBinIcon class="size-4 shrink-0 text-danger" />
          </div>
          <div class="flex flex-col">
            <Label>Delete file</Label>
            <Description>Move to trash</Description>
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
