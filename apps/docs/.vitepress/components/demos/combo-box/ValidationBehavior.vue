<script setup lang="ts">
import { ref } from "vue";
import { Button, ComboBox, Description, FieldError, Form, Input, Label, ListBox } from "@hero-ui-vue/vue";

const animals = [
  { id: "aardvark", name: "Aardvark" },
  { id: "cat", name: "Cat" },
  { id: "dog", name: "Dog" },
  { id: "kangaroo", name: "Kangaroo" },
  { id: "panda", name: "Panda" },
  { id: "snake", name: "Snake" },
];

const nativeMessage = ref<string | null>(null);
const ariaMessage = ref<string | null>(null);

function onNativeSubmit(event: Event) {
  event.preventDefault();
  nativeMessage.value = "Submitted with native validation.";
}

function onAriaSubmit(event: Event) {
  event.preventDefault();
  ariaMessage.value = "Submitted with ARIA validation.";
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <Form class="flex w-[256px] flex-col gap-4" @submit="onNativeSubmit">
      <ComboBox is-required class="w-full" name="animal" validation-behavior="native">
        <Label>Animal (native)</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Select an animal..." />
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
        <Description>Blocks submission when the value is missing</Description>
        <FieldError />
      </ComboBox>
      <Button class="w-fit" type="submit">Submit</Button>
      <p v-if="nativeMessage" class="text-sm text-muted">{{ nativeMessage }}</p>
    </Form>
    <Form class="flex w-[256px] flex-col gap-4" @submit="onAriaSubmit">
      <ComboBox is-required class="w-full" name="animal-aria" validation-behavior="aria">
        <Label>Animal (ARIA)</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Select an animal..." />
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
        <Description>Shows errors in realtime and does not block submission</Description>
        <FieldError />
      </ComboBox>
      <Button class="w-fit" type="submit">Submit</Button>
      <p v-if="ariaMessage" class="text-sm text-muted">{{ ariaMessage }}</p>
    </Form>
  </div>
</template>
