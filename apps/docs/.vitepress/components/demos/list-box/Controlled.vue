<script setup lang="ts">
import { computed, ref } from "vue";
import { Avatar, Description, Label, ListBox, Surface, type Selection } from "@hero-ui-vue/vue";
import { CheckIcon } from "../gravity-icons";

const selected = ref<Selection>(new Set(["1"]));
const selectedItems = computed(() =>
  selected.value === "all" ? ["all"] : Array.from(selected.value),
);
</script>

<template>
  <div class="space-y-4">
    <Surface class="w-[256px] rounded-3xl shadow-surface">
      <ListBox
        v-model:selected-keys="selected"
        aria-label="Users"
        selection-mode="multiple"
      >
        <ListBox.Item id="1" text-value="Bob">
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
          <ListBox.ItemIndicator>
            <template #default="{ isSelected }">
              <CheckIcon v-if="isSelected" class="size-4 text-accent-soft-foreground" />
            </template>
          </ListBox.ItemIndicator>
        </ListBox.Item>
        <ListBox.Item id="2" text-value="Fred">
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
          <ListBox.ItemIndicator>
            <template #default="{ isSelected }">
              <CheckIcon v-if="isSelected" class="size-4 text-accent-soft-foreground" />
            </template>
          </ListBox.ItemIndicator>
        </ListBox.Item>
        <ListBox.Item id="3" text-value="Martha">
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
          <ListBox.ItemIndicator>
            <template #default="{ isSelected }">
              <CheckIcon v-if="isSelected" class="size-4 text-accent-soft-foreground" />
            </template>
          </ListBox.ItemIndicator>
        </ListBox.Item>
      </ListBox>
    </Surface>
    <p class="text-sm text-muted">
      Selected: {{ selectedItems.length > 0 ? selectedItems.join(", ") : "None" }}
    </p>
  </div>
</template>
