<script setup lang="ts">
import { ref } from "vue";
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";

const open = ref(false);
</script>
<template>
  <div class="flex min-w-sm flex-col items-center justify-center gap-4">
    <p class="text-sm text-muted">
      Dropdown is: <strong>{{ open ? "open" : "closed" }}</strong>
    </p>
    <Dropdown v-model:is-open="open">
      <Dropdown.Trigger>
        <Button aria-label="Menu" variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu>
          <Dropdown.Item id="new-file" text-value="New file">
            <Label>New file</Label>
          </Dropdown.Item>
          <Dropdown.Item id="open-file" text-value="Open file">
            <Label>Open file</Label>
          </Dropdown.Item>
          <Dropdown.Item id="save-file" text-value="Save file">
            <Label>Save file</Label>
          </Dropdown.Item>
          <Dropdown.Item id="delete-file" text-value="Delete file" variant="danger">
            <Label>Delete file</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </div>
</template>
