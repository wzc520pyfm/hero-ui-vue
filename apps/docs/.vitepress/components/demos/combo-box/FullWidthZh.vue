<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="w-[400px] space-y-4">
    <ComboBox full-width>
      <Label>最喜欢的动物</Label>
      <ComboBox.InputGroup>
        <Input placeholder="搜索动物…" />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox>
            <ListBox.Item id="aardvark" text-value="土豚">
              土豚
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="cat" text-value="猫">
              猫
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="dog" text-value="狗">
              狗
              <ListBox.ItemIndicator />
            </ListBox.Item>
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
  </div>
</template>
