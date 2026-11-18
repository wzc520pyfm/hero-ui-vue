<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Actions</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="new-file" text-value="New file">
          <Label>New file</Label>
        </Dropdown.Item>
        <Dropdown.Item id="copy-link" text-value="Copy link">
          <Label>Copy link</Label>
        </Dropdown.Item>
        <Dropdown.Item id="edit-file" text-value="Edit file">
          <Label>Edit file</Label>
        </Dropdown.Item>
        <Dropdown.Item id="delete-file" text-value="Delete file" variant="danger">
          <Label>Delete file</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
