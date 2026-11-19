<script setup lang="ts">
import { Button, ComboBox, FieldError, Form, Input, Label, ListBox } from "@hero-ui-vue/vue";

function onSubmit(event: Event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget as HTMLFormElement);
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    data[key] = value.toString();
  });
  alert("表单提交成功！");
}
</script>
<template>
  <Form class="flex w-[256px] flex-col gap-4" @submit="onSubmit">
    <ComboBox is-required class="w-full" name="animal">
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
      <FieldError />
    </ComboBox>
    <Button type="submit">提交</Button>
  </Form>
</template>
