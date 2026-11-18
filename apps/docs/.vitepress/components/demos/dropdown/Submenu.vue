<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Share</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item id="copy-link" text-value="Copy Link">
          <Label>Copy Link</Label>
        </Dropdown.Item>
        <Dropdown.Item id="facebook" text-value="Facebook">
          <Label>Facebook</Label>
        </Dropdown.Item>
        <Dropdown.Item id="twitter" text-value="Twitter">
          <Label>X / Twitter</Label>
        </Dropdown.Item>
        <Dropdown.SubmenuTrigger>
          <Dropdown.Item id="share" text-value="Share">
            <Label>Other</Label>
            <Dropdown.SubmenuIndicator />
          </Dropdown.Item>
          <Dropdown.Popover placement="right">
            <Dropdown.Menu>
              <Dropdown.Item id="whatsapp" text-value="WhatsApp">
                <Label>WhatsApp</Label>
              </Dropdown.Item>
              <Dropdown.Item id="telegram" text-value="Telegram">
                <Label>Telegram</Label>
              </Dropdown.Item>
              <Dropdown.Item id="discord" text-value="Discord">
                <Label>Discord</Label>
              </Dropdown.Item>
              <Dropdown.SubmenuTrigger>
                <Dropdown.Item id="email" text-value="Email">
                  <Label>Email</Label>
                  <Dropdown.SubmenuIndicator />
                </Dropdown.Item>
                <Dropdown.Popover placement="right">
                  <Dropdown.Menu>
                    <Dropdown.Item id="work" text-value="Work email">
                      <Label>Work email</Label>
                    </Dropdown.Item>
                    <Dropdown.Item id="personal" text-value="Personal email">
                      <Label>Personal email</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown.SubmenuTrigger>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown.SubmenuTrigger>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
