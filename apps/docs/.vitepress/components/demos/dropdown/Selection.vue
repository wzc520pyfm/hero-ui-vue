<script setup lang="ts">
import { Button, Dropdown } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button>Font</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu selection-mode="single">
        <Dropdown.Item id="sans">Sans Serif<Dropdown.ItemIndicator /></Dropdown.Item>
        <Dropdown.Item id="serif">Serif<Dropdown.ItemIndicator /></Dropdown.Item>
        <Dropdown.Item id="mono">Monospace<Dropdown.ItemIndicator /></Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
