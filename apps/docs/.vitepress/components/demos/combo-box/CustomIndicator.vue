<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
import { ChevronsExpandVertical } from "../select/icons";
</script>
<template>
  <ComboBox class="w-[256px]">
    <Label>Favorite Animal</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Search animals..." />
      <ComboBox.Trigger>
        <ChevronsExpandVertical class="size-3" />
      </ComboBox.Trigger>
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
            <ListBox.Item id="aardvark" text-value="Aardvark">
              Aardvark
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="cat" text-value="Cat">
              Cat
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="dog" text-value="Dog">
              Dog
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="Kangaroo">
              Kangaroo
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="panda" text-value="Panda">
              Panda
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="snake" text-value="Snake">
              Snake
              <ListBox.ItemIndicator />
            </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
