<script setup lang="ts">
import { computed, ref } from "vue";
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";

const selected = ref(new Set(["bold"]));
const selectedItems = computed(() => [...selected.value]);
</script>
<template>
  <div class="flex min-w-sm flex-col items-center justify-center gap-4">
    <p class="text-sm text-muted">
      已选： {{ selectedItems.length > 0 ? selectedItems.join(", ") : "无" }}
    </p>
    <Dropdown>
      <Dropdown.Trigger>
        <Button aria-label="菜单" variant="secondary">操作</Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu v-model:selected-keys="selected" selection-mode="multiple">
          <Dropdown.Item id="bold" text-value="粗体">
            <Label>粗体</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          <Dropdown.Item id="italic" text-value="斜体">
            <Label>斜体</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          <Dropdown.Item id="underline" text-value="下划线">
            <Label>下划线</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </div>
</template>
