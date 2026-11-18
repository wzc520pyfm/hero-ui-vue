<script setup lang="ts">
import { Avatar, Description, Label, ListBox } from "@hero-ui-vue/vue";
</script>

<template>
  <ListBox
    aria-label="Assignee"
    class="w-56 rounded-xl border border-border/80 bg-surface p-1 shadow-sm"
    selection-mode="single"
  >
    <ListBox.Item
      class="rounded-lg data-[focused=true]:bg-accent/10 data-[selected=true]:bg-accent/5"
      id="1"
      text-value="Bob"
    >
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
    <ListBox.Item
      class="rounded-lg data-[focused=true]:bg-accent/10 data-[selected=true]:bg-accent/5"
      id="2"
      text-value="Fred"
    >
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
  </ListBox>
</template>
