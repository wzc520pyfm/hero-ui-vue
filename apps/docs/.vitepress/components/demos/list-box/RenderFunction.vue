<script setup lang="ts">
import { Avatar, Description, Label, ListBox } from "@hero-ui-vue/vue";
</script>

<template>
  <!-- React `render={(props) => <div {...props} data-custom="true" />}` maps to `as` plus fallthrough attributes. -->
  <ListBox
    aria-label="Users"
    as="div"
    class="w-[220px]"
    data-custom="true"
    selection-mode="single"
  >
    <ListBox.Item id="1" as="span" data-custom="foo" text-value="Bob">
      <Avatar size="sm">
        <Avatar.Image
          alt="Bob"
          src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
        />
        <Avatar.Fallback>B</Avatar.Fallback>
      </Avatar>
      <div class="flex flex-col">
        <Label>Bob</Label>
        <Description>bob@heroui.com</Description>
      </div>
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Item id="2" as="span" data-custom="bar" text-value="Fred">
      <Avatar size="sm">
        <Avatar.Image
          alt="Fred"
          src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg"
        />
        <Avatar.Fallback>F</Avatar.Fallback>
      </Avatar>
      <div class="flex flex-col">
        <Label>Fred</Label>
        <Description>fred@heroui.com</Description>
      </div>
      <ListBox.ItemIndicator />
    </ListBox.Item>
    <ListBox.Item id="3" as="span" data-custom="baz" text-value="Martha">
      <Avatar size="sm">
        <Avatar.Image
          alt="Martha"
          src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg"
        />
        <Avatar.Fallback>M</Avatar.Fallback>
      </Avatar>
      <div class="flex flex-col">
        <Label>Martha</Label>
        <Description>martha@heroui.com</Description>
      </div>
      <ListBox.ItemIndicator />
    </ListBox.Item>
  </ListBox>
</template>
