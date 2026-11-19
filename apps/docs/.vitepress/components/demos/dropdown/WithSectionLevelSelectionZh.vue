<script setup lang="ts">
import { ref } from "vue";
import { Button, Dropdown, Header, Kbd, Label, Separator } from "@hero-ui-vue/vue";

const textStyles = ref(new Set(["bold", "italic"]));
const textAlignment = ref(new Set(["left"]));
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">样式</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu>
        <Dropdown.Section>
          <Header>操作</Header>
          <Dropdown.Item id="cut" text-value="剪切">
            <Label>剪切</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>X</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="copy" text-value="复制">
            <Label>复制</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>C</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="paste" text-value="粘贴">
            <Label>粘贴</Label>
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
          <Header>文本样式</Header>
          <Dropdown.Item id="bold" text-value="粗体">
            <Dropdown.ItemIndicator />
            <Label>粗体</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>B</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="italic" text-value="斜体">
            <Dropdown.ItemIndicator />
            <Label>斜体</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>I</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="underline" text-value="下划线">
            <Dropdown.ItemIndicator />
            <Label>下划线</Label>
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
          <Header>文本对齐</Header>
          <Dropdown.Item id="left" text-value="左对齐">
            <Dropdown.ItemIndicator type="dot" />
            <Label>左对齐</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="alt" />
              <Kbd.Content>A</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="center" text-value="居中">
            <Dropdown.ItemIndicator type="dot" />
            <Label>居中</Label>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="alt" />
              <Kbd.Content>H</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item id="right" text-value="右对齐">
            <Dropdown.ItemIndicator type="dot" />
            <Label>右对齐</Label>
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
