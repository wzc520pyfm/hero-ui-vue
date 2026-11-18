<script setup lang="ts">
import { Button, Dropdown, Kbd, Label } from "@hero-ui-vue/vue";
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
          <SquarePlus class="size-4 shrink-0 text-muted" />
          <Label>New file</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>N</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="open-file" text-value="Open file">
          <FolderOpen class="size-4 shrink-0 text-muted" />
          <Label>Open file</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>O</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="save-file" text-value="Save file">
          <FloppyDisk class="size-4 shrink-0 text-muted" />
          <Label>Save file</Label>
          <Kbd class="ms-auto" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>S</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" text-value="Delete file" variant="danger">
          <TrashBin class="size-4 shrink-0 text-danger" />
          <Label>Delete file</Label>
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
