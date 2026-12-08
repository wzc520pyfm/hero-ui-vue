<script setup lang="ts">
import { ref } from "vue";
import { Label, ListBox, Select } from "@hero-ui-vue/vue";

const selected = ref(["california", "texas"]);
</script>
<template>
  <div class="space-y-4">
    <Select
      v-model="selected"
      class="w-[256px]"
      placeholder="Select states"
      selection-mode="multiple"
    >
      <Label>States (controlled multiple)</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox selection-mode="multiple">
          <ListBox.Item id="california" text-value="California">
            California
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="texas" text-value="Texas">
            Texas
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="florida" text-value="Florida">
            Florida
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="new-york" text-value="New York">
            New York
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="illinois" text-value="Illinois">
            Illinois
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="pennsylvania" text-value="Pennsylvania">
            Pennsylvania
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
    <p class="text-sm text-muted">
      Selected: {{ selected.length > 0 ? selected.join(", ") : "None" }}
    </p>
  </div>
</template>
