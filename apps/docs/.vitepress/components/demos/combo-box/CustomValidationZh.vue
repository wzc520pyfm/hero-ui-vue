<script setup lang="ts">
import { Button, ComboBox, FieldError, Form, Input, Label, ListBox } from "@hero-ui-vue/vue";
import type { ComboBoxValidationValue } from "@hero-ui-vue/vue";

const animals = [
  { id: "aardvark", name: "土豚" },
  { id: "cat", name: "猫" },
  { id: "dog", name: "狗" },
  { id: "kangaroo", name: "袋鼠" },
  { id: "panda", name: "熊猫" },
  { id: "snake", name: "蛇" },
];

function validate(value: ComboBoxValidationValue) {
  if (value.selectedKey == null) return "请选择一种动物";
  if (value.selectedKey === "snake") return "不允许选择蛇";
  return true;
}

function onSubmit(event: Event) {
  event.preventDefault();
  alert("表单提交成功！");
}
</script>

<template>
  <Form class="flex w-[256px] flex-col gap-4" @submit="onSubmit">
    <ComboBox is-required class="w-full" name="animal" :validate="validate">
      <Label>最喜欢的动物</Label>
      <ComboBox.InputGroup>
        <Input placeholder="搜索动物…" />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox>
          <ListBox.Item v-for="animal in animals" :id="animal.id" :key="animal.id" :text-value="animal.name">
            {{ animal.name }}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </ComboBox.Popover>
      <FieldError />
    </ComboBox>
    <Button class="w-fit" type="submit">提交</Button>
  </Form>
</template>
