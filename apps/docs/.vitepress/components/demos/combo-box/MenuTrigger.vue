<script setup lang="ts">
import { ComboBox, Description, Input, Label, ListBox } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex w-full max-w-sm flex-col gap-8">
    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">Focus (default)</p>
      <ComboBox class="w-[256px]" menu-trigger="focus">
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item id="aardvark" text-value="Aardvark">Aardvark<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="cat" text-value="Cat">Cat<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="dog" text-value="Dog">Dog<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="Kangaroo">Kangaroo<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="panda" text-value="Panda">Panda<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="snake" text-value="Snake">Snake<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>Popover opens when the input is focused</Description>
      </ComboBox>
    </div>

    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">Input</p>
      <ComboBox class="w-[256px]" menu-trigger="input">
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item id="aardvark" text-value="Aardvark">Aardvark<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="cat" text-value="Cat">Cat<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="dog" text-value="Dog">Dog<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="Kangaroo">Kangaroo<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="panda" text-value="Panda">Panda<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="snake" text-value="Snake">Snake<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>Popover opens when the user edits the input text</Description>
      </ComboBox>
    </div>

    <div class="flex flex-col gap-2">
      <p class="text-sm font-medium text-muted">Manual</p>
      <ComboBox class="w-[256px]" menu-trigger="manual">
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item id="aardvark" text-value="Aardvark">Aardvark<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="cat" text-value="Cat">Cat<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="dog" text-value="Dog">Dog<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="kangaroo" text-value="Kangaroo">Kangaroo<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="panda" text-value="Panda">Panda<ListBox.ItemIndicator /></ListBox.Item>
            <ListBox.Item id="snake" text-value="Snake">Snake<ListBox.ItemIndicator /></ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>Popover only opens when the trigger button is pressed or arrow keys are used</Description>
      </ComboBox>
    </div>
  </div>
</template>
