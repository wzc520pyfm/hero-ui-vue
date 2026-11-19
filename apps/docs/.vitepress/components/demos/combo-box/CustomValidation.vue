<script setup lang="ts">
import { Button, ComboBox, FieldError, Form, Input, Label, ListBox } from "@hero-ui-vue/vue";
import type { ComboBoxValidationValue } from "@hero-ui-vue/vue";

const animals = [
  { id: "aardvark", name: "Aardvark" },
  { id: "cat", name: "Cat" },
  { id: "dog", name: "Dog" },
  { id: "kangaroo", name: "Kangaroo" },
  { id: "panda", name: "Panda" },
  { id: "snake", name: "Snake" },
];

function validate(value: ComboBoxValidationValue) {
  if (value.selectedKey == null) return "Please select an animal";
  if (value.selectedKey === "snake") return "Snakes are not allowed";
  return true;
}

function onSubmit(event: Event) {
  event.preventDefault();
  alert("Form submitted successfully!");
}
</script>

<template>
  <Form class="flex w-[256px] flex-col gap-4" @submit="onSubmit">
    <ComboBox is-required class="w-full" name="animal" :validate="validate">
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <Input placeholder="Search animals..." />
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
    <Button class="w-fit" type="submit">Submit</Button>
  </Form>
</template>
