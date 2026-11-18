<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";

const selected = ref(new Set(["bold"]));
const selectedItems = computed(() => [...selected.value]);
</script>
<template>
  <div class="flex min-w-sm flex-col items-center justify-center gap-4">
    <p class="text-sm text-muted">
      Selected: {{ selectedItems.length > 0 ? selectedItems.join(", ") : "None" }}
    </p>
    <Dropdown>
      <Dropdown.Trigger>
        <Button aria-label="Menu" variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu v-model:selected-keys="selected" selection-mode="multiple">
          <Dropdown.Item id="bold" text-value="Bold">
            <Label>Bold</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          <Dropdown.Item id="italic" text-value="Italic">
            <Label>Italic</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          <Dropdown.Item id="underline" text-value="Underline">
            <Label>Underline</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </div>
</template>
