<script setup lang="ts">
import { Button, Dropdown } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button>Actions</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="new">New file</Dropdown.Item>
        <Dropdown.Item id="open">Open</Dropdown.Item>
        <Dropdown.Item id="delete" variant="danger">Delete</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
