<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="w-[400px] space-y-4">
    <ComboBox full-width>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <Input placeholder="Search animals..." />
        <ComboBox.Trigger />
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
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
  </div>
</template>
