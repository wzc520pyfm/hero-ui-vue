<script setup lang="ts">
import { ComboBox, Description, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <ComboBox allows-custom-value class="w-[256px]">
    <Label>最喜欢的动物</Label>
    <ComboBox.InputGroup>
      <Input placeholder="搜索或输入动物…" />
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
    <Description>可输入任意动物名称，即使不在列表中</Description>
  </ComboBox>
</template>
