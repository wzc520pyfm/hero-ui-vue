<script setup lang="ts">
import { ref } from "vue";
import { Button, ComboBox, Description, FieldError, Form, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "aardvark", name: "土豚" },
  { id: "cat", name: "猫" },
  { id: "dog", name: "狗" },
  { id: "kangaroo", name: "袋鼠" },
  { id: "panda", name: "熊猫" },
  { id: "snake", name: "蛇" },
];

const message = ref<string | null>(null);

function onSubmit(event: Event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget as HTMLFormElement);
  message.value = `key：${formData.get("animal")}。文本：${formData.get("animal-text")}。`;
}
</script>
<template>
  <Form class="flex w-[256px] flex-col gap-4" @submit="onSubmit">
    <ComboBox is-required class="w-full" form-value="key" name="animal">
      <Label>动物</Label>
      <ComboBox.InputGroup>
        <Input placeholder="选择动物…" />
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
      <Description>提交选中项的 key</Description>
      <FieldError />
    </ComboBox>
    <ComboBox is-required class="w-full" form-value="text" name="animal-text">
      <Label>动物（文本）</Label>
      <ComboBox.InputGroup>
        <Input placeholder="选择动物…" />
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
      <Description>提交选中项的文本</Description>
      <FieldError />
    </ComboBox>
    <Button class="w-fit" type="submit">提交</Button>
    <p v-if="message" class="text-sm text-muted">{{ message }}</p>
  </Form>
</template>
