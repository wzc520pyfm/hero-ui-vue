<script setup lang="ts">
import { ref } from "vue";
import { ComboBox, Input, Label, ListBox } from "@hero-ui-vue/vue";

const inputValue = ref("");
</script>
<template>
  <div class="space-y-2">
    <ComboBox class="w-[256px]" v-model:input-value="inputValue">
      <Label>搜索（受控输入）</Label>
      <ComboBox.InputGroup>
        <Input placeholder="输入以搜索…" />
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
    </ComboBox>
    <p class="text-sm text-muted">输入值： {{ inputValue || "（空）" }}</p>
  </div>
</template>
