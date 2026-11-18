<script setup lang="ts">
import { ref } from "vue";
import { Button, Dropdown, Header, Label } from "@hero-ui-vue/vue";

const selected = ref(new Set(["apple"]));
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Fruits</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu v-model:selected-keys="selected" selection-mode="single">
        <Dropdown.Section>
          <Header>Select a fruit</Header>
          <Dropdown.Item id="apple" text-value="Apple">
            <Dropdown.ItemIndicator>
              <template #default="{ isSelected }">
                <svg v-if="isSelected" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
                  <path
                    class="text-accent-soft-foreground"
                    clip-rule="evenodd"
                    d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14m3.1-8.55a.75.75 0 1 0-1.2-.9L7.419 8.858L6.03 7.47a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.13-.08z"
                    fill="currentColor"
                    fill-rule="evenodd"
                  />
                </svg>
              </template>
            </Dropdown.ItemIndicator>
            <Label>Apple</Label>
          </Dropdown.Item>
          <Dropdown.Item id="banana" text-value="Banana">
            <Dropdown.ItemIndicator>
              <template #default="{ isSelected }">
                <svg v-if="isSelected" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
                  <path
                    class="text-accent-soft-foreground"
                    clip-rule="evenodd"
                    d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14m3.1-8.55a.75.75 0 1 0-1.2-.9L7.419 8.858L6.03 7.47a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.13-.08z"
                    fill="currentColor"
                    fill-rule="evenodd"
                  />
                </svg>
              </template>
            </Dropdown.ItemIndicator>
            <Label>Banana</Label>
          </Dropdown.Item>
          <Dropdown.Item id="cherry" text-value="Cherry">
            <Dropdown.ItemIndicator>
              <template #default="{ isSelected }">
                <svg v-if="isSelected" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
                  <path
                    class="text-accent-soft-foreground"
                    clip-rule="evenodd"
                    d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14m3.1-8.55a.75.75 0 1 0-1.2-.9L7.419 8.858L6.03 7.47a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.13-.08z"
                    fill="currentColor"
                    fill-rule="evenodd"
                  />
                </svg>
              </template>
            </Dropdown.ItemIndicator>
            <Label>Cherry</Label>
          </Dropdown.Item>
        </Dropdown.Section>
        <Dropdown.Item id="orange" text-value="Orange">
          <Dropdown.ItemIndicator>
            <template #default="{ isSelected }">
              <svg v-if="isSelected" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
                <path
                  class="text-accent-soft-foreground"
                  clip-rule="evenodd"
                  d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14m3.1-8.55a.75.75 0 1 0-1.2-.9L7.419 8.858L6.03 7.47a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.13-.08z"
                  fill="currentColor"
                  fill-rule="evenodd"
                />
              </svg>
            </template>
          </Dropdown.ItemIndicator>
          <Label>Orange</Label>
        </Dropdown.Item>
        <Dropdown.Item id="pear" text-value="Pear">
          <Dropdown.ItemIndicator>
            <template #default="{ isSelected }">
              <svg v-if="isSelected" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
                <path
                  class="text-accent-soft-foreground"
                  clip-rule="evenodd"
                  d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14m3.1-8.55a.75.75 0 1 0-1.2-.9L7.419 8.858L6.03 7.47a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.13-.08z"
                  fill="currentColor"
                  fill-rule="evenodd"
                />
              </svg>
            </template>
          </Dropdown.ItemIndicator>
          <Label>Pear</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
