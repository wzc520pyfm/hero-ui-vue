<script setup lang="ts">
import { ref } from "vue";
import { Button, Label, ListBox, Select } from "@hero-ui-vue/vue";

const isOpen = ref(false);
</script>
<template>
  <div class="space-y-4">
    <Select v-model:is-open="isOpen" class="w-[256px]" placeholder="Select one">
      <Label>State</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="florida" text-value="Florida">
            Florida
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="delaware" text-value="Delaware">
            Delaware
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="california" text-value="California">
            California
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="texas" text-value="Texas">
            Texas
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="new-york" text-value="New York">
            New York
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="washington" text-value="Washington">
            Washington
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <Button @press="isOpen = !isOpen">{{ isOpen ? "Close" : "Open" }} Select</Button>
    <p class="text-sm text-muted">Select is {{ isOpen ? "open" : "closed" }}</p>
  </div>
</template>
