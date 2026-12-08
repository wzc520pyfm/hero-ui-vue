<script setup lang="ts">
import { ref } from "vue";
import { Button, Dropdown, Header, Label } from "@hero-ui-vue/vue";

const selected = ref(new Set(["apple"]));
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">喜爱的水果</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu v-model:selected-keys="selected" selection-mode="multiple">
        <Dropdown.Section>
          <Header>选择水果</Header>
          <Dropdown.Item id="apple" text-value="苹果">
            <Dropdown.ItemIndicator />
            <Label>苹果</Label>
          </Dropdown.Item>
          <Dropdown.Item id="banana" text-value="香蕉">
            <Dropdown.ItemIndicator />
            <Label>香蕉</Label>
          </Dropdown.Item>
          <Dropdown.Item id="cherry" text-value="樱桃">
            <Dropdown.ItemIndicator />
            <Label>樱桃</Label>
          </Dropdown.Item>
        </Dropdown.Section>
        <Dropdown.Item id="orange" text-value="橙子">
          <Dropdown.ItemIndicator />
          <Label>橙子</Label>
        </Dropdown.Item>
        <Dropdown.Item id="pear" text-value="梨">
          <Dropdown.ItemIndicator />
          <Label>梨</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
