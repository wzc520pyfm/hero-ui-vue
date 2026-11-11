<script setup lang="ts">
import { Button, Dropdown } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button>Edit</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="cut">Cut</Dropdown.Item>
        <Dropdown.Item id="copy">Copy</Dropdown.Item>
        <Dropdown.SubmenuTrigger>
          <Dropdown.Item id="share">
            Share
            <Dropdown.SubmenuIndicator />
          </Dropdown.Item>
          <Dropdown.Popover placement="right start">
            <Dropdown.Menu>
              <Dropdown.Item id="email">Email</Dropdown.Item>
              <Dropdown.Item id="link">Copy link</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown.SubmenuTrigger>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
