<script setup lang="ts">
import { Button, FieldError, Form, Label, ListBox, Select, Surface } from "@hero-ui-vue/vue";

function onSubmit(event: Event) {
  event.preventDefault();
  alert("表单提交成功！");
}
</script>
<template>
  <Surface class="w-[320px] rounded-3xl p-6">
    <Form class="flex w-full flex-col gap-4" @submit="onSubmit">
      <Select is-required class="w-full" name="state" placeholder="请选择" variant="secondary">
        <Label>州</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="florida" text-value="佛罗里达">
              佛罗里达
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="delaware" text-value="特拉华">
              特拉华
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="california" text-value="加利福尼亚">
              加利福尼亚
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="texas" text-value="德克萨斯">
              德克萨斯
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="new-york" text-value="纽约">
              纽约
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="washington" text-value="华盛顿">
              华盛顿
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
        <FieldError />
      </Select>
      <Select
        is-required
        class="w-full"
        name="country"
        placeholder="请选择国家"
        variant="secondary"
      >
        <Label>国家</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="usa" text-value="美国">
              美国
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="canada" text-value="加拿大">
              加拿大
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="mexico" text-value="墨西哥">
              墨西哥
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="uk" text-value="英国">
              英国
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="france" text-value="法国">
              法国
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="germany" text-value="德国">
              德国
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
        <FieldError />
      </Select>
      <Button type="submit">提交</Button>
    </Form>
  </Surface>
</template>
