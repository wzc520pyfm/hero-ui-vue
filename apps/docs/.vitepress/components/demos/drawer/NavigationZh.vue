<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
import {
  BarsIcon,
  BellIcon,
  EnvelopeIcon,
  GearIcon,
  HouseIcon,
  MagnifierIcon,
  PersonIcon,
} from "../gravity-icons";

const navItems = [
  { icon: HouseIcon, label: "首页" },
  { icon: MagnifierIcon, label: "搜索" },
  { icon: BellIcon, label: "通知" },
  { icon: EnvelopeIcon, label: "消息" },
  { icon: PersonIcon, label: "个人资料" },
  { icon: GearIcon, label: "设置" },
];
</script>
<template>
  <Drawer>
    <Button variant="secondary"><BarsIcon />菜单</Button>
    <Drawer.Backdrop>
      <Drawer.Content placement="left">
        <Drawer.Dialog>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>导航</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <nav class="flex flex-col gap-1">
              <button
                v-for="item in navItems"
                :key="item.label"
                class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                type="button"
              >
                <component :is="item.icon" class="size-5 text-muted" />{{ item.label }}
              </button>
            </nav>
          </Drawer.Body>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
