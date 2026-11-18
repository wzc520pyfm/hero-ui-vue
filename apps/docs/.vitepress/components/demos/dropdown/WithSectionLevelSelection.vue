<script setup lang="ts">
import { ref } from "vue";
import { Button, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";

const textStyles = ref(new Set(["bold", "italic"]));
const textAlignment = ref(new Set(["left"]));
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Styles</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu>
        <Dropdown.Section>
          <Header>Actions</Header>
          <Dropdown.Item id="cut" text-value="Cut">
            <Label>Cut</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>X</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="copy" text-value="Copy">
            <Label>Copy</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>C</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="paste" text-value="Paste">
            <Label>Paste</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>U</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
        <Separator />
        <Dropdown.Section
          v-model:selected-keys="textStyles"
          selection-mode="multiple"
        >
          <Header>Text Style</Header>
          <Dropdown.Item id="bold" text-value="Bold">
            <Dropdown.ItemIndicator />
            <Label>Bold</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>B</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="italic" text-value="Italic">
            <Dropdown.ItemIndicator />
            <Label>Italic</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>I</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="underline" text-value="Underline">
            <Dropdown.ItemIndicator />
            <Label>Underline</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>U</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
        <Separator />
        <Dropdown.Section
          v-model:selected-keys="textAlignment"
          selection-mode="single"
        >
          <Header>Text Alignment</Header>
          <Dropdown.Item id="left" text-value="Left">
            <Dropdown.ItemIndicator type="dot" />
            <Label>Left</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="alt" />
              <Kbd.Content>A</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="center" text-value="Center">
            <Dropdown.ItemIndicator type="dot" />
            <Label>Center</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="alt" />
              <Kbd.Content>H</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="right" text-value="Right">
            <Dropdown.ItemIndicator type="dot" />
            <Label>Right</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="alt" />
              <Kbd.Content>D</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
