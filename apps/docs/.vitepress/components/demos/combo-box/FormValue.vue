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

const message = ref<string | null>(null);

function onSubmit(event: Event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget as HTMLFormElement);
  message.value = `Key: ${formData.get("animal")}. Text: ${formData.get("animal-text")}.`;
}
</script>
<template>
  <Form class="flex w-[256px] flex-col gap-4" @submit="onSubmit">
    <ComboBox is-required class="w-full" form-value="key" name="animal">
      <Label>Animal</Label>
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
      <Description>Submits the selected key</Description>
      <FieldError />
    </ComboBox>
    <ComboBox is-required class="w-full" form-value="text" name="animal-text">
      <Label>Animal (text)</Label>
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
      <Description>Submits the selected text</Description>
      <FieldError />
    </ComboBox>
    <Button class="w-fit" type="submit">Submit</Button>
    <p v-if="message" class="text-sm text-muted">{{ message }}</p>
  </Form>
</template>
