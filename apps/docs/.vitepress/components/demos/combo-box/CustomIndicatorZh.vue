<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";
import { ChevronsExpandVertical } from "../select/icons";
</script>
<template>
  <ComboBox class="w-[256px]">
    <Label>最喜欢的动物</Label>
    <ComboBox.InputGroup>
      <Input placeholder="搜索动物…" />
      <ComboBox.Trigger>
        <ChevronsExpandVertical class="size-3" />
      </ComboBox.Trigger>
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
            <ListBox.Item id="kangaroo" text-value="袋鼠">
              袋鼠
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="panda" text-value="熊猫">
              熊猫
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="snake" text-value="蛇">
              蛇
              <ListBox.ItemIndicator />
            </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
