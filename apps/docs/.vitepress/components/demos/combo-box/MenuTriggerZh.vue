<script setup lang="ts">
import { ComboBox, Description, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-full max-w-sm flex-col gap-8">
    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">聚焦（默认）</p>
      <ComboBox class="w-[256px]" menu-trigger="focus">
        <Label>最喜欢的动物</Label>
        <ComboBox.InputGroup>
          <Input placeholder="搜索动物…" />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item id="aardvark" text-value="土豚">土豚<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="cat" text-value="猫">猫<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="dog" text-value="狗">狗<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="袋鼠">袋鼠<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="panda" text-value="熊猫">熊猫<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="snake" text-value="蛇">蛇<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>输入框获得焦点时打开弹出层</Description>
      </ComboBox>
    </div>

    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">输入</p>
      <ComboBox class="w-[256px]" menu-trigger="input">
        <Label>最喜欢的动物</Label>
        <ComboBox.InputGroup>
          <Input placeholder="搜索动物…" />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item id="aardvark" text-value="土豚">土豚<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="cat" text-value="猫">猫<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="dog" text-value="狗">狗<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="袋鼠">袋鼠<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="panda" text-value="熊猫">熊猫<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="snake" text-value="蛇">蛇<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>用户编辑输入文本时打开弹出层</Description>
      </ComboBox>
    </div>

    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">手动</p>
      <ComboBox class="w-[256px]" menu-trigger="manual">
        <Label>最喜欢的动物</Label>
        <ComboBox.InputGroup>
          <Input placeholder="搜索动物…" />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item id="aardvark" text-value="土豚">土豚<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="cat" text-value="猫">猫<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="dog" text-value="狗">狗<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="袋鼠">袋鼠<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="panda" text-value="熊猫">熊猫<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="snake" text-value="蛇">蛇<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>仅在按下触发按钮或使用方向键时打开弹出层</Description>
      </ComboBox>
    </div>
  </div>
</template>
