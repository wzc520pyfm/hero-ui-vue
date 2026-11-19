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

const nativeMessage = ref<string | null>(null);
const ariaMessage = ref<string | null>(null);

function onNativeSubmit(event: Event) {
  event.preventDefault();
  nativeMessage.value = "已通过原生校验提交。";
}

function onAriaSubmit(event: Event) {
  event.preventDefault();
  ariaMessage.value = "已通过 ARIA 校验提交。";
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <Form class="flex w-[256px] flex-col gap-4" @submit="onNativeSubmit">
      <ComboBox is-required class="w-full" name="animal" validation-behavior="native">
        <Label>动物（原生校验）</Label>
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
        <Description>值为空时阻止提交</Description>
        <FieldError />
      </ComboBox>
      <Button class="w-fit" type="submit">提交</Button>
      <p v-if="nativeMessage" class="text-sm text-muted">{{ nativeMessage }}</p>
    </Form>
    <Form class="flex w-[256px] flex-col gap-4" @submit="onAriaSubmit">
      <ComboBox is-required class="w-full" name="animal-aria" validation-behavior="aria">
        <Label>动物（ARIA 校验）</Label>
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
        <Description>实时显示错误，不阻止提交</Description>
        <FieldError />
      </ComboBox>
      <Button class="w-fit" type="submit">提交</Button>
      <p v-if="ariaMessage" class="text-sm text-muted">{{ ariaMessage }}</p>
    </Form>
  </div>
</template>
