<script setup lang="ts">
import { Button, Description, Dropdown, Kbd, Label } from "@hero-ui-vue/vue";
import { FloppyDisk, FolderOpen, SquarePlus, TrashBin } from "./icons";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Actions</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="new-file" text-value="New file">
          <div class="flex h-8 items-start justify-center pt-px">
            <SquarePlus class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>New file</Label>
            <Description>Create a new file</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>N</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="open-file" text-value="Open file">
          <div class="flex h-8 items-start justify-center pt-px">
            <FolderOpen class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>Open file</Label>
            <Description>Open an existing file</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>O</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="save-file" text-value="Save file">
          <div class="flex h-8 items-start justify-center pt-px">
            <FloppyDisk class="size-4 shrink-0 text-muted" />
          </div>
          <div class="flex flex-col">
            <Label>Save file</Label>
            <Description>Save the current file</Description>
          </div>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>S</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" text-value="Delete file" variant="danger">
          <div class="flex h-8 items-start justify-center pt-px">
            <TrashBin class="size-4 shrink-0 text-danger" />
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
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
