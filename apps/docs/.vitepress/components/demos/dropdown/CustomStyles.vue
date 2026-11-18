<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button variant="secondary">Actions</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="rounded-xl border border-border/80 bg-surface p-1 shadow-sm">
      <Dropdown.Menu>
        <Dropdown.Item class="rounded-lg data-[focused=true]:bg-default" id="rename" text-value="Rename">
          <Label>Rename</Label>
        </Dropdown.Item>
        <Dropdown.Item
          class="rounded-lg data-[focused=true]:bg-default"
          id="duplicate"
          text-value="Duplicate"
        >
          <Label>Duplicate</Label>
        </Dropdown.Item>
        <Dropdown.Item
          class="rounded-lg data-[focused=true]:bg-danger-soft"
          id="delete"
          text-value="Delete"
          variant="danger"
        >
          <Label>Delete</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
