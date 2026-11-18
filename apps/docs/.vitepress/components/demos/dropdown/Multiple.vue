<script setup lang="ts">
import { ref } from "vue";
import { Button, Dropdown, Header, Label } from "@hero-ui-vue/vue";

const selected = ref(new Set(["apple"]));
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Preferred Fruits</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu v-model:selected-keys="selected" selection-mode="multiple">
        <Dropdown.Section>
          <Header>Select a fruit</Header>
          <Dropdown.Item id="apple" text-value="Apple">
            <Dropdown.ItemIndicator />
            <Label>Apple</Label>
          </Dropdown.Item>
          <Dropdown.Item id="banana" text-value="Banana">
            <Dropdown.ItemIndicator />
            <Label>Banana</Label>
          </Dropdown.Item>
          <Dropdown.Item id="cherry" text-value="Cherry">
            <Dropdown.ItemIndicator />
            <Label>Cherry</Label>
          </Dropdown.Item>
        </Dropdown.Section>
        <Dropdown.Item id="orange" text-value="Orange">
          <Dropdown.ItemIndicator />
          <Label>Orange</Label>
        </Dropdown.Item>
        <Dropdown.Item id="pear" text-value="Pear">
          <Dropdown.ItemIndicator />
          <Label>Pear</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
