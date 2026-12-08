<script setup lang="ts">
import { Button, Dropdown, Label } from "@hero-ui-vue/vue";
import { ArrowRight } from "./icons";

function onAction(key: string | number) {
  console.log(`Selected: ${key}`);
}
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="菜单" variant="secondary">分享</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu @action="onAction">
        <Dropdown.Item id="copy-link" text-value="复制链接">
          <Label>复制链接</Label>
        </Dropdown.Item>
        <Dropdown.Item id="facebook" text-value="Facebook">
          <Label>Facebook</Label>
        </Dropdown.Item>
        <Dropdown.SubmenuTrigger>
          <Dropdown.Item id="share" text-value="分享">
            <Label>更多选项</Label>
            <Dropdown.SubmenuIndicator>
              <ArrowRight class="size-3.5 text-muted" />
            </Dropdown.SubmenuIndicator>
          </Dropdown.Item>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item id="whatsapp" text-value="WhatsApp">
                <Label>WhatsApp</Label>
              </Dropdown.Item>
              <Dropdown.Item id="telegram" text-value="Telegram">
                <Label>Telegram</Label>
              </Dropdown.Item>
              <Dropdown.SubmenuTrigger>
                <Dropdown.Item id="email" text-value="邮件">
                  <Label>Email</Label>
                  <Dropdown.SubmenuIndicator>
                    <svg
                      class="size-3.5 text-muted"
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </Dropdown.SubmenuIndicator>
                </Dropdown.Item>
                <Dropdown.Popover>
                  <Dropdown.Menu>
                    <Dropdown.Item id="work" text-value="工作邮箱">
                      <Label>工作邮箱</Label>
                    </Dropdown.Item>
                    <Dropdown.Item id="personal" text-value="个人邮箱">
                      <Label>个人邮箱</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown.SubmenuTrigger>
              <Dropdown.Item id="discord" text-value="Discord">
                <Label>Discord</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown.SubmenuTrigger>
        <Dropdown.SubmenuTrigger>
          <Dropdown.Item id="other" text-value="其他">
            <Label>其他（默认指示器）</Label>
            <Dropdown.SubmenuIndicator />
          </Dropdown.Item>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item id="sms" text-value="SMS">
                <Label>SMS</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown.SubmenuTrigger>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
